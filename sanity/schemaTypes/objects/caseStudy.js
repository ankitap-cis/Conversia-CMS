import { defineArrayMember, defineField, defineType } from 'sanity'
import { BlockquoteIcon } from '@sanity/icons/Blockquote'
import { ThLargeIcon } from '@sanity/icons/ThLarge'
import { SparklesIcon } from '@sanity/icons/Sparkles'
import { StarIcon } from '@sanity/icons/Star'
import { DocumentTextIcon } from '@sanity/icons/DocumentText'

const QUOTE_HINT = 'Without quotation marks — they are added automatically.'

const quotesField = (name, title, description) =>
  defineField({
    name,
    title,
    type: 'array',
    description,
    of: [{ type: 'text', rows: 2 }],
  })

// Text with optional sub-headings and highlighted points (shown as boxes)
const caseStudyTextType = defineType({
  name: 'caseStudyText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Sub-heading', value: 'h3' },
      ],
      lists: [{ title: 'Highlighted points (boxes)', value: 'bullet' }],
      marks: { decorators: [{ title: 'Bold', value: 'strong' }], annotations: [] },
    }),
  ],
})

export const caseStudyTextSection = defineType({
  name: 'caseStudyTextSection',
  title: 'Text + quotes',
  type: 'object',
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'caseStudyText',
      description: 'Bullet points are shown as highlighted boxes. Start a point with bold words for its lead-in.',
    }),
    quotesField('quotes', 'Quotes (shown beside the text)', QUOTE_HINT),
  ],
  preview: {
    select: { title: 'title', eyebrow: 'eyebrow' },
    prepare: ({ title, eyebrow }) => ({ title, subtitle: `${eyebrow ? `${eyebrow} · ` : ''}Text + quotes` }),
  },
})

export const caseStudyMomentsSection = defineType({
  name: 'caseStudyMomentsSection',
  title: 'Capability cards',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'intro', title: 'Intro paragraph', type: 'text', rows: 4 }),
    defineField({
      name: 'moments',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'moment',
          type: 'object',
          fields: [
            defineField({ name: 'when', title: 'When (small label)', type: 'string', description: 'e.g. "Before important meetings"' }),
            defineField({ name: 'icon', title: 'Icon', type: 'iconName' }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
            defineField({ name: 'quote', title: 'Quote (optional)', type: 'text', rows: 2, description: QUOTE_HINT }),
          ],
          preview: { select: { title: 'title', subtitle: 'when' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', eyebrow: 'eyebrow' },
    prepare: ({ title, eyebrow }) => ({ title, subtitle: `${eyebrow ? `${eyebrow} · ` : ''}Capability cards` }),
  },
})

export const caseStudyResultsSection = defineType({
  name: 'caseStudyResultsSection',
  title: 'Results',
  type: 'object',
  icon: SparklesIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'intro', title: 'Intro paragraph', type: 'text', rows: 3 }),
    defineField({ name: 'featuredQuote', title: 'Featured quote', type: 'text', rows: 2, description: QUOTE_HINT }),
    defineField({
      name: 'columns',
      title: 'Result columns',
      type: 'array',
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          name: 'resultColumn',
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 4 }),
            defineField({
              name: 'quoteBoxes',
              title: 'Quote boxes',
              type: 'array',
              description: 'Each box can hold one or more quotes.',
              of: [
                defineArrayMember({
                  name: 'quoteBox',
                  type: 'object',
                  icon: BlockquoteIcon,
                  fields: [quotesField('quotes', 'Quotes', QUOTE_HINT)],
                  preview: {
                    select: { quotes: 'quotes' },
                    prepare: ({ quotes }) => ({ title: quotes?.[0] ?? 'Quote box', subtitle: `${quotes?.length ?? 0} quote(s)` }),
                  },
                }),
              ],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', eyebrow: 'eyebrow' },
    prepare: ({ title, eyebrow }) => ({ title, subtitle: `${eyebrow ? `${eyebrow} · ` : ''}Results` }),
  },
})

export const caseStudyClosingSection = defineType({
  name: 'caseStudyClosingSection',
  title: 'Summary & contributors',
  type: 'object',
  icon: StarIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'statement', title: 'Summary (large text)', type: 'text', rows: 4 }),
    defineField({ name: 'shift', title: 'Highlighted line', type: 'string' }),
    defineField({ name: 'contributorsLabel', title: 'Contributors heading', type: 'string' }),
    defineField({
      name: 'contributors',
      title: 'Contributors',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'contributor',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
          ],
          preview: { select: { title: 'name', subtitle: 'role' } },
        }),
      ],
    }),
    defineField({ name: 'note', title: 'Small note', type: 'string' }),
    defineField({
      name: 'showPdfLink',
      title: 'Show "Download the case study (PDF)" link',
      type: 'boolean',
      description: 'Only shown once a PDF is uploaded on the case study.',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'eyebrow', subtitle: 'shift' },
    prepare: ({ title, subtitle }) => ({ title: title || 'Summary & contributors', subtitle }),
  },
})

// All case-study page fields, kept together on the resource document
export const caseStudyPageType = defineType({
  name: 'caseStudyPage',
  title: 'Case study page',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small label above the heading, e.g. "Customer story".' }),
    defineField({
      name: 'intro',
      title: 'Intro paragraph',
      type: 'text',
      rows: 3,
      description: 'Shown under the page heading.',
    }),
    defineField({ name: 'heroButton', title: 'Main button', type: 'link' }),
    defineField({
      name: 'logo',
      title: 'Customer logo',
      type: 'image',
      description: 'SVG or PNG. Shown at the top of the facts panel.',
    }),
    defineField({
      name: 'facts',
      title: 'Facts panel',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'fact',
          type: 'object',
          options: { columns: 2 },
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'value', title: 'Value', type: 'string', validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        }),
      ],
    }),
    defineField({
      name: 'pdf',
      title: 'Case study PDF',
      type: 'file',
      options: { accept: 'application/pdf' },
      description: 'The "Download the PDF" links appear once a PDF is uploaded.',
    }),
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'array',
      description: 'Sections appear in this order, with alternating backgrounds. Drag to reorder.',
      of: [
        { type: 'caseStudyTextSection' },
        { type: 'caseStudyMomentsSection' },
        { type: 'caseStudyResultsSection' },
        { type: 'caseStudyClosingSection' },
      ],
    }),
    defineField({ name: 'cta', title: 'Bottom call to action', type: 'ctaSection' }),
  ],
})

export const caseStudyTypes = [
  caseStudyTextType,
  caseStudyTextSection,
  caseStudyMomentsSection,
  caseStudyResultsSection,
  caseStudyClosingSection,
  caseStudyPageType,
]
