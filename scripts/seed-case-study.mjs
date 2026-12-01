// Adds the full Seno Medical case study page (/customers/seno-medical), converted from the
// approved prototype on conversia-ai.io, to the existing "resource-seno-medical" document.
//
// Content: scripts/data/seno-medical.json
// Logo:    scripts/data/seno-medical-logo.svg (uploaded as an image)
//
// The case-study PDF linked in the prototype does not exist there (404), so no PDF is
// uploaded; the "Download the PDF" links appear as soon as one is added in the Studio.
//
// Safe to re-run: if the case study page already has content, nothing is changed.
//
// Run:  npx sanity exec scripts/seed-case-study.mjs --with-user-token
import { createReadStream, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })
const data = JSON.parse(readFileSync(resolve('scripts/data/seno-medical.json'), 'utf8'))
const ID = 'resource-seno-medical'

const logo = await client.assets.upload('image', createReadStream(resolve('scripts/data/seno-medical-logo.svg')), {
  filename: 'seno-medical-logo.svg',
})
console.log(`ok  logo asset ${logo._id}`)

const caseStudyPage = {
  _type: 'caseStudyPage',
  eyebrow: data.eyebrow,
  intro: data.intro,
  heroButton: { _type: 'link', ...data.heroButton },
  logo: { _type: 'image', asset: { _type: 'reference', _ref: logo._id } },
  facts: data.facts,
  sections: data.sections,
  cta: data.cta,
}

for (const id of [ID, `drafts.${ID}`]) {
  const doc = await client.getDocument(id)
  if (!doc) continue
  if (doc.caseStudyPage?.sections?.length) {
    console.log(`ok  ${id} (case study page already has content, left as is)`)
    continue
  }
  await client
    .patch(id)
    .set({ caseStudyPage })
    .setIfMissing({
      headline: data.headline,
      seo: { _type: 'seo', metaTitle: data.metaTitle, metaDescription: data.metaDescription },
    })
    .commit()
  console.log(`ok  ${id}`)
}
