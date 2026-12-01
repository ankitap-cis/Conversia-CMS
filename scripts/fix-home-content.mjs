// One-off: bring the Sanity homePage content in line with the live site copy
// (the hardcoded homepage before the Sanity migration) and fix broken links/alt text.
//
// Run:  npx sanity login            (once)
//       npx sanity exec scripts/fix-home-content.mjs --with-user-token
//
// Only text fields are patched; images and section order are left as they are.
import { randomBytes } from 'node:crypto'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })
const key = () => randomBytes(6).toString('hex')

// Patch the published document and, if one exists, the unpublished draft too
for (const id of ['homePage', 'drafts.homePage']) {
  const doc = await client.getDocument(id)
  if (!doc) continue
  const set = buildPatch(doc)
  await client.patch(id).set(set).commit()
  console.log(`${id}: patched ${Object.keys(set).length} fields`)
}

function buildPatch(doc) {
  const byType = (type) => doc.sections?.find((s) => s._type === type)
  const path = (section, field) => `sections[_key=="${section._key}"].${field}`

  const set = {}
  const hero = byType('heroSection')
  const workflow = byType('workflowSection')
  const how = byType('howItWorksSection')

  if (hero) {
    Object.assign(set, {
      [path(hero, 'eyebrow')]: 'AI-powered commercial enablement for MedTech and life sciences',
      [path(hero, 'heading')]: 'Make your best commercial playbook show up in every interaction.',
      [path(hero, 'benefits')]: [
        {
          _key: key(),
          title: 'Help teams perform better, faster',
          description: 'Learn products, prepare for meetings, practice conversations, and follow up.',
        },
        {
          _key: key(),
          title: "Powered by your company's intelligence",
          description: 'Use approved content, clinical evidence, playbooks, and expert know-how.',
        },
      ],
      [path(hero, 'primaryButton')]: {
        text: 'Request a Demo',
        link: '/contact?intent=demo&source=home&section=hero',
      },
      [path(hero, 'secondaryButton')]: { text: 'See How Conversia Works', link: '#how-it-works' },
      [path(hero, 'imageAlt')]:
        'A sales representative reviews a Conversia Pre-Call Plan before a hospital meeting.',
      [path(hero, 'preCallCard')]: {
        title: 'Pre-Call Plan',
        items: [
          {
            _key: key(),
            label: 'Top message',
            description: "Show how the workflow fits the imaging team's day.",
          },
          {
            _key: key(),
            label: 'Discovery questions',
            description: 'What would change for technologists in week one?',
          },
          {
            _key: key(),
            label: 'Next step',
            description: 'Agree on an evaluation plan with the department chair.',
          },
        ],
        groundingLabel: 'Grounded in',
        groundingSources: 'Approved messaging · Clinical evidence summary · Your playbook',
      },
      [path(hero, 'industries')]: {
        label: 'Built for',
        items: [
          'Medical Devices',
          'Pharmaceuticals & Biotechnology',
          'Digital Health',
          'Life Science Technologies & Instruments',
        ],
      },
    })
  }

  if (workflow) {
    Object.assign(set, {
      [path(workflow, 'description')]:
        "Conversia's capabilities are not disconnected AI tools. They apply the same company-specific intelligence across different moments of work.",
      [path(workflow, 'diagramAlt')]: 'Conversia workflow and company intelligence diagram',
      [path(workflow, 'swipeHint')]: 'Swipe to see the full diagram.',
    })
  }

  if (how) {
    Object.assign(set, {
      [path(how, 'title')]: 'How it works',
      [path(how, 'diagramAlt')]: 'Capture, codify, activate and improve company intelligence',
      [path(how, 'swipeHint')]: 'Swipe to see the full diagram.',
      // was "/company-intelligence-system", which is a 404
      [path(how, 'link')]: {
        text: 'Explore the Company Intelligence System',
        href: '/platform/company-intelligence-system',
      },
    })
  }

  return set
}
