// Moves the homepage sections that were still hardcoded in Home.jsx into Sanity
// (Platform tabs, Customer story, Why Conversia, Services, closing CTA) and fills in
// the homepage SEO fields.
//
// Safe to re-run: a section type that already exists on the page is skipped, and
// SEO is only set when empty. If an unpublished draft exists it gets the same changes,
// so editors do not see stale content in the Studio.
//
// Run:  npx sanity login            (once)
//       npx sanity exec scripts/seed-home-sections.mjs --with-user-token
import { randomBytes } from 'node:crypto'
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })

// Every object inside an array needs a unique _key in Sanity
const withKeys = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) =>
      item && typeof item === 'object' ? { _key: randomBytes(6).toString('hex'), ...withKeys(item) } : item,
    )
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withKeys(v)]))
  }
  return value
}

const SEO = {
  _type: 'seo',
  metaTitle: 'Conversia AI · Commercial AI for MedTech and Life Sciences',
  metaDescription:
    'Turn company intelligence into practical AI workflows that help healthcare commercial teams prepare, practice, and perform.',
}

const SECTIONS = [
  {
    _type: 'platformSection',
    eyebrow: 'The platform',
    title: 'Practical AI for every stage of commercial work.',
    description: [
      {
        _type: 'block',
        style: 'normal',
        markDefs: [],
        children: [
          {
            _type: 'span',
            marks: [],
            text: 'Conversia turns your strategy, knowledge, and expert know-how into company-specific AI-powered workflows that help healthcare commercial teams ',
          },
          {
            _type: 'span',
            marks: ['strong'],
            text: 'prepare, practice, and perform.',
          },
        ],
      },
    ],
    tabs: [
      {
        _type: 'platformTab',
        label: 'Prepare',
        title: 'Know what matters before the interaction.',
        capabilities: [
          {
            _type: 'capability',
            icon: 'clipboard-list',
            title: 'Pre-Call Plan',
            summary: 'Turn customer and opportunity context into a focused plan for the next interaction.',
            href: '/prepare/pre-call-plan',
            moment: 'Meeting objective',
            outputs: [
              {
                _type: 'outputRow',
                label: 'Meeting objective',
                text: 'Identify what’s blocking the decision.',
              },
              {
                _type: 'outputRow',
                label: 'Key insight',
                text: 'Clinical stakeholders are supportive, but purchasing needs stronger economic justification.',
              },
            ],
          },
          {
            _type: 'capability',
            icon: 'graduation-cap',
            title: 'Conversational Learning',
            summary: 'Build and reinforce critical product, clinical, messaging, and commercial knowledge.',
            href: '/prepare/conversational-learning',
            moment: 'The team needs to understand and use a newly released clinical paper.',
            outputs: [
              {
                _type: 'outputRow',
                label: 'The moment',
                text: 'The team needs to understand and use a newly released clinical paper.',
              },
              {
                _type: 'outputRow',
                label: 'AI Coach',
                text: 'The study population matters when explaining results.',
              },
            ],
          },
          {
            _type: 'capability',
            icon: 'radar',
            title: 'Field Intelligence',
            summary: 'Surface relevant account, stakeholder, and market signals.',
            href: '/prepare/field-intelligence',
            moment: 'What we found',
            outputs: [
              {
                _type: 'outputRow',
                label: 'What we found',
                text: 'The imaging director spoke publicly about reducing diagnostic delays.',
              },
              {
                _type: 'outputRow',
                label: 'Recommended approach',
                text: 'Lead with workflow challenges before product capabilities.',
              },
            ],
          },
          {
            _type: 'capability',
            icon: 'file-search',
            title: 'Analyst',
            summary:
              'Turn complex clinical, economic, product, and customer information into practical insight.',
            href: '/prepare/analyst',
            moment: 'Key insight',
            outputs: [
              {
                _type: 'outputRow',
                label: 'Key insight',
                text: 'The largest projected benefit comes from added patient capacity.',
              },
              {
                _type: 'outputRow',
                label: 'Customer-ready narrative',
                text: 'The model suggests an opportunity to serve more patients with existing resources.',
              },
            ],
          },
        ],
      },
      {
        _type: 'platformTab',
        label: 'Practice',
        title: 'Build confidence before it counts.',
        capabilities: [
          {
            _type: 'capability',
            icon: 'messages-square',
            title: 'Role Play & Coaching',
            summary:
              'Rehearse realistic customer situations and receive immediate feedback against company-defined standards.',
            href: '/practice/role-play-coaching',
            moment: 'I’m meeting a physician who doubts our clinical evidence.',
            outputs: [
              {
                _type: 'outputRow',
                label: 'The moment',
                text: 'I’m meeting a physician who doubts our clinical evidence.',
              },
              {
                _type: 'outputRow',
                label: 'Try this',
                text: 'Acknowledge the concern, clarify population differences, and reference approved evidence.',
              },
            ],
          },
        ],
      },
      {
        _type: 'platformTab',
        label: 'Perform',
        title: 'Put company intelligence to work.',
        capabilities: [
          {
            _type: 'capability',
            icon: 'message-circle',
            title: 'Private Chat & Prompt Library',
            summary: 'Access company-grounded answers and repeat proven commercial workflows.',
            href: '/perform/private-chat-prompt-library',
            moment: 'My clinical champion is enthusiastic, but leadership isn’t moving.',
            outputs: [
              {
                _type: 'outputRow',
                label: 'The moment',
                text: 'My clinical champion is enthusiastic, but leadership isn’t moving.',
              },
              {
                _type: 'outputRow',
                label: 'Potential gap',
                text: 'Strong clinical support, but no confirmed economic sponsor.',
              },
            ],
          },
          {
            _type: 'capability',
            icon: 'mail',
            title: 'Customer Communications',
            summary:
              'Turn customer, opportunity, and company context into relevant outreach and follow-through.',
            href: '/perform/customer-communications',
            moment: 'My champion has gone quiet after a promising evaluation.',
            outputs: [
              {
                _type: 'outputRow',
                label: 'The moment',
                text: 'My champion has gone quiet after a promising evaluation.',
              },
              {
                _type: 'outputRow',
                label: 'Next move',
                text: 'Reconnect around implementation questions and invite the operations lead.',
              },
            ],
          },
        ],
      },
      {
        _type: 'platformTab',
        label: 'Enable',
        title: 'Equip the field with approved content.',
        capabilities: [
          {
            _type: 'capability',
            icon: 'pen-line',
            title: 'Content Creator',
            summary:
              'Turn approved company intelligence into presentations, talk tracks, FAQs, training, and other commercial content.',
            href: '/enable/content-creator',
            moment: 'My reps need a presentation tailored to hospital executives.',
            outputs: [
              {
                _type: 'outputRow',
                label: 'The moment',
                text: 'My reps need a presentation tailored to hospital executives.',
              },
              {
                _type: 'outputRow',
                label: 'Working draft',
                text: 'The challenge, the opportunity, and the business case.',
              },
            ],
          },
        ],
      },
    ],
    foundation: {
      label: 'Powered by your Company Intelligence',
      items: ['Strategy', 'Approved Content', 'Customer Insights', 'Expert Know-how', 'Proven Practices'],
    },
    link: {
      _type: 'link',
      text: 'Explore the Platform',
      href: '/platform',
    },
    hint: 'Select a capability to see an example.',
    momentLabel: 'The moment',
    contextLabel: 'Draws on',
    contextText: 'CRM · company intelligence · approved guidance',
    exploreLabel: 'Explore',
  },
  {
    _type: 'customerStorySection',
    eyebrow: 'Customer story',
    title: 'How Seno Medical is turning leadership expertise into repeatable field action.',
    description:
      'Seno already had the clinical evidence, commercial strategy, and leadership expertise. Conversia is helping turn that expertise into repeatable preparation, practice, coaching, communication, and decision-making workflows that can reach every seller and every opportunity.',
    pullText: 'The shift is from “We have a strong playbook” to “The playbook shows up in the work.”',
    testimonials: [
      {
        _type: 'testimonial',
        label: 'Win More',
        quote: 'I am making progress in my deals and getting meetings because I am better prepared.',
        name: 'Thomas Daniels',
        role: 'Account Executive, Seno Medical',
      },
      {
        _type: 'testimonial',
        label: 'Ramp Faster',
        quote:
          'I need them to be at that level faster and better. And I do think this is the way to get there.',
        name: 'Alex Hamlow',
        role: 'Chief Revenue Officer, Seno Medical',
      },
      {
        _type: 'testimonial',
        label: 'Scale Smarter',
        quote: "I'm trying to get the whole team on that same trajectory. This is helping.",
        name: 'Alex Hamlow',
        role: 'Chief Revenue Officer, Seno Medical',
      },
    ],
    link: {
      _type: 'link',
      text: 'Read the Seno Medical story',
      href: '/customers/seno-medical',
    },
    moreTitle: 'What field teams say about everyday use',
    moreTestimonials: [
      {
        _type: 'testimonial',
        label: 'Pre-Call Plan',
        quote: 'Amazingly helpful. I print it before I go in on my calls.',
        name: 'Thomas Daniels',
        role: 'Account Executive, Seno Medical',
      },
      {
        _type: 'testimonial',
        label: 'Private Chat',
        quote: "It's incredible how it draws from our wealth of knowledge.",
        name: 'Field team member',
        role: 'MedTech company',
      },
      {
        _type: 'testimonial',
        label: 'Role Play & Coaching',
        quote:
          "It really does force you to analyze what you're saying... ‘You said this, did you consider saying that?’",
        name: 'Field team member',
        role: 'MedTech company',
      },
    ],
  },
  {
    _type: 'whySection',
    eyebrow: 'Why Conversia',
    title: 'Generic AI raises the baseline. Company intelligence creates advantage.',
    description:
      'Most AI tools give every user the same starting point. Conversia starts from what makes your organization different, and works alongside your teams to keep that advantage growing.',
    cards: [
      {
        _type: 'whyCard',
        icon: 'stethoscope',
        title: 'Built for healthcare commercial work',
        description:
          'Designed around evidence, claims, clinical and economic stakeholders, and value analysis. Not generic sales tasks.',
      },
      {
        _type: 'whyCard',
        icon: 'layers',
        title: 'Built on your company intelligence',
        description:
          'Approved content, playbooks, customer insights, and expert know-how are captured once and applied in every workflow. No one rebuilds context in a prompt.',
        link: {
          _type: 'link',
          href: '/platform/company-intelligence-system',
          text: 'How Conversia complements general-purpose AI',
        },
      },
      {
        _type: 'whyCard',
        icon: 'handshake',
        title: 'Built with your teams, not just delivered to them',
        description:
          'We train your people, find new use cases, and refine the ones already working, so value keeps growing after launch.',
        link: {
          _type: 'link',
          href: '/services',
          text: 'How we partner',
        },
      },
    ],
    trust: {
      title: 'Designed for trusted everyday use',
      items: [
        {
          _type: 'trustItem',
          icon: 'cloud',
          label: 'AWS-hosted',
        },
        {
          _type: 'trustItem',
          icon: 'key-round',
          label: 'Controlled access',
        },
        {
          _type: 'trustItem',
          icon: 'boxes',
          label: 'Customer data isolated by organization',
        },
        {
          _type: 'trustItem',
          icon: 'lock',
          label: 'Encryption protections',
        },
        {
          _type: 'trustItem',
          icon: 'shield-check',
          label: 'Customer content is not used to train public models',
        },
      ],
    },
    founder: {
      name: 'Jose Molina',
      initials: 'JM',
      role: 'Founder and CEO',
      linkedinUrl: 'https://www.linkedin.com/in/josegmolina/',
      details: [
        '20+ years leading healthcare technology commercialization, with 15+ product launches.',
        'Johnson & Johnson / Abiomed · Medtronic · Fresenius Medical Care / NxStage · GE Healthcare',
      ],
      link: {
        _type: 'link',
        text: 'About Conversia',
        href: '/about',
      },
    },
  },
  {
    _type: 'servicesSection',
    title: 'Technology where it fits. Hands-on partnership where it matters.',
    description:
      'Conversia combines practical AI technology with healthcare commercial expertise, workflow design, implementation, and adoption support. Customers can engage in three complementary ways.',
    cards: [
      {
        _type: 'serviceCard',
        icon: 'settings-2',
        title: 'Platform Services',
        description:
          'Implement Conversia around priority commercial workflows, then continuously improve adoption, performance, and value.',
        link: {
          _type: 'link',
          text: 'Explore Platform Services',
          href: '/services#platform-services',
        },
      },
      {
        _type: 'serviceCard',
        icon: 'workflow',
        title: 'AI Enablement Partner Services',
        description:
          'Design and implement AI-enabled workflows using the technologies that best fit your organization.',
        link: {
          _type: 'link',
          text: 'Explore AI Enablement Partner Services',
          href: '/services#ai-enablement-partner',
        },
      },
      {
        _type: 'serviceCard',
        icon: 'briefcase',
        title: 'Commercialization Support',
        description:
          'Complete high-priority commercial projects faster by combining AI-enabled execution with experienced commercial judgment.',
        link: {
          _type: 'link',
          text: 'Explore Commercialization Support',
          href: '/services#commercialization-support',
        },
      },
    ],
  },
  {
    _type: 'ctaSection',
    title: 'Make sure the playbook shows up in the work.',
    description:
      'See how Conversia turns your strategy, knowledge, and expert know-how into everyday commercial execution.',
    button: {
      _type: 'link',
      text: 'Request a Demo',
      href: '/contact?intent=demo&source=home&section=closing',
    },
  },
]

const ids = ['homePage', 'drafts.homePage']
for (const id of ids) {
  const doc = await client.getDocument(id)
  if (!doc) continue

  const existing = new Set((doc.sections ?? []).map((s) => s._type))
  const missing = SECTIONS.filter((s) => !existing.has(s._type))

  const patch = client.patch(id).setIfMissing({ sections: [] })
  if (missing.length) patch.append('sections', withKeys(missing))
  if (!doc.seo?.metaTitle && !doc.seo?.metaDescription) patch.set({ seo: SEO })

  await patch.commit()
  console.log(
    `${id}: added ${missing.length ? missing.map((s) => s._type).join(', ') : 'no sections (all present)'}`,
  )
}
