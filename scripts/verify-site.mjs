// End-to-end check of the Sanity-driven site. Run against a running Next server:
//
//   npm run build && npx next start -p 3100     (in another terminal)
//   node scripts/verify-site.mjs http://localhost:3100
//
// 1. Crawls every route under src/app plus every internal link found on them and
//    reports anything that is not HTTP 200 (with the page that links to it).
// 2. Loads the published Sanity content and checks that every text value is actually
//    visible on the page that should show it (script tags stripped, so text that only
//    sits in the React payload does not count).
//
// Exit code 1 if a Sanity check fails or a page in src/app does not return 200.
// Broken links are reported separately, since some point to pages not built yet.
import { readdirSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const BASE = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')
const PROJECT_ID = 'gw92rsfm'
const DATASET = 'conversia'

// Which Sanity documents (and which of their fields) feed which URL.
// only/skip are matched against the field path, e.g. "sections[0].heading".
const CARD_FIELDS = /^(title|summary|customerName|industry)$/
const ARTICLE_CTA = /^articleCta\./
function targetsFor(doc, firstArticleUrl) {
  switch (doc._type) {
    case 'homePage':
      return [{ url: '/' }]
    case 'resourcesPage':
      return [
        { url: '/resources', skip: ARTICLE_CTA },
        // the button link gets ?source=… added per article, so only its text is compared
        { url: firstArticleUrl, only: /^articleCta\.(title|description|button\.text)$/ },
      ]
    case 'resource':
      return doc.resourceType === 'caseStudy'
        ? [
            { url: '/resources', only: CARD_FIELDS },
            { url: `/customers/${doc.slug?.current}`, skip: /^(title|summary|industry)$/, title: true },
          ]
        : [
            { url: '/resources', only: CARD_FIELDS },
            { url: `/resources/${doc.slug?.current}`, skip: CARD_FIELDS, title: true },
          ]
    case 'person':
      return [{ url: firstArticleUrl }]
    default:
      return []
  }
}

// Fields whose values are not shown as text (enums, dates rendered differently…)
const SKIP_FIELDS = new Set(['slug', 'icon', 'resourceType', 'datePrecision', 'publishedAt', 'featured'])
// String fields holding a URL: checked as an href on the page instead of as text
const URL_FIELDS = new Set(['href', 'link', 'linkedinUrl', 'url'])

// Interactive content only renders the first tab / capability until clicked
const HIDDEN_UNTIL_CLICKED = [/\.tabs\[[1-9]\d*\]/, /\.capabilities\[[1-9]\d*\]/]

const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')

const visible = (html) =>
  decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+?>/g, (tag) => {
        // keep attribute values that are user-visible (alt, aria-label, title, meta content)
        const attrs = [...tag.matchAll(/\s(?:alt|aria-label|title|content)="([^"]*)"/g)].map((m) => m[1])
        if (attrs.length) return ` ${attrs.join(' ')} `
        // inline tags sit inside running text: removing them must not add a space
        return /^<\/?(a|b|strong|i|em|span|small|sup|sub|code)\b/i.test(tag) ? '' : ' '
      }),
  )
    .replace(/\s+/g, ' ')

function appRoutes(dir = 'src/app') {
  const routes = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) routes.push(...appRoutes(full))
    else if (/^page\.(js|jsx|ts|tsx)$/.test(name)) {
      const route = '/' + relative('src/app', dir).split(sep).filter(Boolean).join('/')
      if (!route.includes('[')) routes.push(route)
    }
  }
  return routes
}

// ---------- 1. crawl ----------
const pages = new Map() // url -> {status, html}
const linkedFrom = new Map() // url -> Set(source)
const queue = appRoutes()
const appRouteSet = new Set(queue)

while (queue.length) {
  const path = queue.shift()
  if (pages.has(path)) continue
  const res = await fetch(BASE + path, { redirect: 'manual' })
  const html = res.headers.get('content-type')?.includes('text/html') ? await res.text() : ''
  pages.set(path, { status: res.status, html })
  if (res.status !== 200) continue
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const url = decode(href)
    if (!url.startsWith('/') || url.startsWith('//')) continue
    const target = url.split('#')[0].split('?')[0] || '/'
    if (!linkedFrom.has(target)) linkedFrom.set(target, new Set())
    linkedFrom.get(target).add(path)
    if (!pages.has(target)) queue.push(target)
  }
}

let failed = false
const badRoutes = [...pages].filter(([p, r]) => appRouteSet.has(p) && r.status !== 200)
const brokenLinks = [...pages].filter(([p, r]) => !appRouteSet.has(p) && r.status !== 200)

console.log(`\n== Pages (${appRouteSet.size} routes in src/app, ${pages.size} URLs crawled)`)
if (badRoutes.length) {
  failed = true
  for (const [p, r] of badRoutes) console.log(`  FAIL ${r.status} ${p}`)
} else console.log('  ok  every route returns 200')

console.log(`\n== Broken internal links (${brokenLinks.length})`)
for (const [p, r] of brokenLinks) {
  console.log(`  ${r.status} ${p}  <- linked from ${[...(linkedFrom.get(p) ?? [])].join(', ')}`)
}

// ---------- 2. Sanity content is visible ----------
const query = `*[_id in ["homePage","resourcesPage"] || _type in ["resource", "person"]] | order(_type desc, publishedAt desc)`
const api = `https://${PROJECT_ID}.api.sanity.io/v2025-02-19/data/query/${DATASET}?query=${encodeURIComponent(query)}`
const docs = (await (await fetch(api)).json()).result

function strings(value, path, out) {
  const key = path.split('.').pop().replace(/\[\d+\]$/, '')
  if (typeof value === 'string' && URL_FIELDS.has(key)) out.push([path, value, 'url'])
  else if (typeof value === 'string') out.push([path, value])
  else if (Array.isArray(value)) {
    // Portable text: compare the joined paragraph text
    value.forEach((v, i) => {
      // Portable text paragraph: compare its whole text
      if (v?._type === 'block') out.push([`${path}[${i}]`, v.children?.map((c) => c.text).join('') ?? ''])
      else strings(v, `${path}[${i}]`, out)
    })
  } else if (value && typeof value === 'object') {
    if (value.asset) return // image
    if (value._type === 'figure' && !value.image?.asset) return // hidden on the site until uploaded
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('_') || SKIP_FIELDS.has(k)) continue
      strings(v, path ? `${path}.${k}` : k, out)
    }
  }
}

const firstArticle = docs.find((d) => d._type === 'resource' && d.resourceType !== 'caseStudy')
const firstArticleUrl = `/resources/${firstArticle?.slug?.current}`

console.log('\n== Sanity content visible on the site')
for (const doc of docs) for (const [index, target] of targetsFor(doc, firstArticleUrl).entries()) {
  const { url } = target
  const page = pages.get(url)
  if (page?.status !== 200) {
    failed = true
    console.log(`  FAIL ${doc._id}: ${url} did not load`)
    continue
  }
  const text = visible(page.html)
  const values = []
  strings(doc, '', values)
  // compare field paths without array indexes against only/skip
  const fieldOf = (path) => path.replace(/^\./, '')
  const scoped = values.filter(([path]) => {
    const f = fieldOf(path)
    if (target.only && !target.only.test(f)) return false
    if (target.skip && target.skip.test(f)) return false
    return f !== 'seo.metaTitle' // checked against <title> below
  })
  const hrefs = new Set([...page.html.matchAll(/\shref="([^"]*)"/g)].map((m) => decode(m[1])))
  const missing = scoped.filter(([path, v, kind]) => {
    if (!v.trim() || HIDDEN_UNTIL_CLICKED.some((re) => re.test(path))) return false
    if (kind === 'url') return !hrefs.has(v.trim())
    // "**bold**" markers in table cells/notes are rendered as <b>
    return !text.includes(v.replace(/\*\*/g, '').trim().replace(/\s+/g, ' '))
  })
  if (missing.length) {
    failed = true
    console.log(`  FAIL ${doc._id} (${url}) — ${missing.length} of ${scoped.length} values not visible:`)
    for (const [path, v] of missing) console.log(`         ${path}: ${JSON.stringify(v.slice(0, 90))}`)
  } else console.log(`  ok   ${doc._id} (${url}) — all ${scoped.length} values visible`)

  // the SEO title belongs to the document's own page: its first target, or the one marked title
  const checksTitle = target.title ?? (doc._type !== 'resource' && doc._type !== 'person' && index === 0)
  if (checksTitle && doc.seo?.metaTitle && !page.html.includes(`<title>${doc.seo.metaTitle.replace(/&/g, '&amp;')}</title>`)) {
    failed = true
    console.log(`  FAIL ${doc._id}: <title> is not the SEO title`)
  }
}

console.log(failed ? '\nRESULT: FAILED' : '\nRESULT: PASSED')
process.exit(failed ? 1 : 0)
