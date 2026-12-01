// Adds the full article pages (from the approved prototype on conversia-ai.io) to the
// existing "resource" documents:
//   - an "Author" document for Jose Molina, referenced by every article
//   - headline, topic, body (text, table, numbered steps, chart, image placeholders),
//     sources, "originally published on", "keep reading" picks and SEO per article
//   - the shared call to action shown at the end of every article (Resources Page)
//
// Content: scripts/data/articles.json (converted from the prototype HTML)
// Chart:   scripts/data/forgetting-curve.svg (uploaded as an image)
//
// Safe to re-run: an article that already has body text is left alone, and existing
// values are never overwritten, so edits made in the Studio are kept.
// Article images could not be recovered from the prototype (they 404 there too); their
// blocks are created with alt text only and show a warning in the Studio until uploaded.
//
// Run:  npx sanity exec scripts/seed-articles.mjs --with-user-token
import { createReadStream, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })
const data = JSON.parse(readFileSync(resolve('scripts/data/articles.json'), 'utf8'))

const AUTHOR_ID = 'person-jose-molina'
const ref = (_ref, _key) => ({ _type: 'reference', _ref, ...(_key ? { _key } : {}) })

// 1. Author
await client.createIfNotExists({ _id: AUTHOR_ID, _type: 'person', name: data.author.name })
await client
  .patch(AUTHOR_ID)
  .setIfMissing({
    role: data.author.role,
    bio: data.author.bio,
    link: { _type: 'link', text: data.author.link.text, href: '/about' },
  })
  .commit()
console.log(`ok  ${AUTHOR_ID}`)

// 2. Chart image (Sanity de-duplicates identical uploads, so re-running is fine)
const chart = await client.assets.upload('image', createReadStream(resolve('scripts/data/forgetting-curve.svg')), {
  filename: 'forgetting-curve.svg',
})
console.log(`ok  chart asset ${chart._id}`)

// Prototype-only helper field -> Sanity image (chart) or nothing (missing photos)
function toFigure({ _sourceFile, ...figure }) {
  if (_sourceFile === 'forgetting-curve.svg') figure.image = { _type: 'image', asset: ref(chart._id) }
  return figure
}

const missingImages = []

// 3. Articles
for (const [slug, article] of Object.entries(data.articles)) {
  const body = article.body.map((block) => (block._type === 'figure' ? toFigure(block) : block))
  const fields = {
    headline: article.headline,
    ...(article.topic ? { topic: article.topic } : {}),
    body,
    ...(article.coverImage ? { coverImage: toFigure(article.coverImage) } : {}),
    ...(article.sources ? { sources: article.sources } : {}),
    ...(article.originalSource ? { originalSource: article.originalSource } : {}),
    related: article.related.map((s, i) => ref(`resource-${s}`, `rel${i}`)),
    seo: { _type: 'seo', metaTitle: article.metaTitle, metaDescription: article.metaDescription },
  }
  for (const f of [article.coverImage, ...article.body].filter((b) => b?._type === 'figure' || b?._sourceFile)) {
    if (f._sourceFile && f._sourceFile !== 'forgetting-curve.svg') missingImages.push(`${slug}: ${f._sourceFile}`)
  }

  for (const id of [`resource-${slug}`, `drafts.resource-${slug}`]) {
    const doc = await client.getDocument(id)
    if (!doc) continue
    const patch = client.patch(id)
    // Old format stored the author's name as text; switch to the Author document
    if (!doc.author || typeof doc.author === 'string') patch.set({ author: ref(AUTHOR_ID) })
    if (!doc.body?.length) patch.setIfMissing(fields)
    await patch.commit()
    console.log(`ok  ${id}${doc.body?.length ? ' (article text already present, left as is)' : ''}`)
  }
}

// 4. Call to action on every article
for (const id of ['resourcesPage', 'drafts.resourcesPage']) {
  if (!(await client.getDocument(id))) continue
  await client
    .patch(id)
    .setIfMissing({
      articleCta: {
        _type: 'ctaSection',
        title: data.cta.title,
        description: data.cta.description,
        button: { _type: 'link', text: data.cta.button.text, href: '/contact?intent=opportunity' },
      },
    })
    .commit()
  console.log(`ok  ${id} (article call to action)`)
}

console.log(`\nImages to upload in the Studio (not available from the prototype):`)
for (const m of missingImages) console.log(`  - ${m}`)
