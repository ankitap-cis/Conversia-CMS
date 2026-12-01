// Moves the hardcoded /resources content into Sanity:
//  - one "resource" document per article / perspective / case study
//  - the "resourcesPage" singleton (hero text, featured case study, bottom CTA, SEO)
//
// Safe to re-run: documents that already exist are left untouched (createIfNotExists),
// so edits made in the Studio are never overwritten.
//
// Run:  npx sanity exec scripts/seed-resources.mjs --with-user-token
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })

const RESOURCES = [
  {
    _id: 'resource-forward-deployed-partner',
    _type: 'resource',
    resourceType: 'article',
    title: 'Unsure Where to Start with AI? Start with a Forward-Deployed Partner',
    slug: {
      _type: 'slug',
      current: 'forward-deployed-partner',
    },
    summary:
      'Most healthcare tech commercial teams have tried AI. Few have changed how the work gets done. Why deployment, not intelligence, is now the constraint.',
    publishedAt: '2026-07-30',
    datePrecision: 'day',
    readingTime: 7,
    author: { _type: 'reference', _ref: 'person-jose-molina' },
  },
  {
    _id: 'resource-agentic-sales-marketing-medtech',
    _type: 'resource',
    resourceType: 'article',
    title: 'AI-Enabled Sales & Marketing Can Fuel Growth and Speed in MedTech',
    slug: {
      _type: 'slug',
      current: 'agentic-sales-marketing-medtech',
    },
    summary:
      'From AI tools to agentic workflows: a five-step path, a worked example from clinical evidence to field execution, and why the human role stays critical.',
    publishedAt: '2026-04-27',
    datePrecision: 'day',
    readingTime: 4,
    author: { _type: 'reference', _ref: 'person-jose-molina' },
  },
  {
    _id: 'resource-ai-experience-problem',
    _type: 'resource',
    resourceType: 'perspective',
    title: 'AI Is Not a Tooling Problem. It’s an Experience Problem.',
    slug: {
      _type: 'slug',
      current: 'ai-experience-problem',
    },
    summary: 'Why reps don’t use generic copilots, and the two things leaders seeing impact do differently.',
    publishedAt: '2026-04-01',
    datePrecision: 'month',
    readingTime: 1,
    author: { _type: 'reference', _ref: 'person-jose-molina' },
  },
  {
    _id: 'resource-annual-sales-meeting-seven-figure-bet',
    _type: 'resource',
    resourceType: 'article',
    title: 'Your Annual Sales Meeting Is a Seven-Figure Bet',
    slug: {
      _type: 'slug',
      current: 'annual-sales-meeting-seven-figure-bet',
    },
    summary:
      'Why annual sales meeting impact fades by March, five evidence-based practices that make it stick, and a Monday-after checklist.',
    publishedAt: '2026-02-02',
    datePrecision: 'day',
    readingTime: 3,
    author: { _type: 'reference', _ref: 'person-jose-molina' },
  },
  {
    _id: 'resource-seno-medical',
    _type: 'resource',
    resourceType: 'caseStudy',
    title: 'How Conversia is helping Seno Medical turn leadership expertise into repeatable field action',
    slug: {
      _type: 'slug',
      current: 'seno-medical',
    },
    summary:
      'Seno already had the clinical evidence, commercial strategy, and leadership expertise. See how that expertise is reaching every seller and every opportunity.',
    customerName: 'Seno Medical',
    industry: 'Medical devices · Diagnostic breast imaging',
  },
]

const RESOURCES_PAGE = {
  _id: 'resourcesPage',
  _type: 'resourcesPage',
  eyebrow: 'Resources',
  title: 'Insights for healthcare commercial teams.',
  summary:
    'How MedTech and life sciences teams are putting AI to work, from customer stories to practical articles.',
  featured: {
    _type: 'reference',
    _ref: 'resource-seno-medical',
  },
  featuredLinkText: 'Read the story',
  cta: {
    _type: 'ctaSection',
    title: 'Have a workflow in mind?',
    description:
      'Bring us one commercial priority. We will show where AI and your company intelligence could make the biggest difference.',
    button: {
      _type: 'link',
      text: 'Explore AI Opportunities',
      href: '/contact?intent=opportunity&source=resources&section=closing',
    },
  },
  seo: {
    _type: 'seo',
    metaTitle: 'Resources · Conversia AI',
    metaDescription: 'Insights and customer stories about practical AI for healthcare commercial teams.',
  },
}

const tx = client.transaction()
// The author is referenced by the articles (full details are added by seed-articles.mjs)
tx.createIfNotExists({ _id: 'person-jose-molina', _type: 'person', name: 'Jose Molina' })
// Resources first so the page can reference the featured one
for (const doc of RESOURCES) tx.createIfNotExists(doc)
tx.createIfNotExists(RESOURCES_PAGE)
await tx.commit()

const ids = [...RESOURCES.map((d) => d._id), RESOURCES_PAGE._id]
const found = await client.fetch('*[_id in $ids]{_id, _updatedAt}', { ids })
for (const doc of found) console.log(`ok  ${doc._id}`)
