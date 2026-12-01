import { defineArrayMember, defineField, defineType } from 'sanity'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { RESOURCE_TYPES, formatResourceDate, resourceTypeTitle } from '../../lib/resourceTypes'

const isCaseStudy = ({ document }) => document?.resourceType === 'caseStudy'

export const resourceType = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'article', title: 'Article page', hidden: isCaseStudy },
    { name: 'caseStudy', title: 'Case study page', hidden: (ctx) => !isCaseStudy(ctx) },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'resourceType',
      title: 'Type',
      type: 'string',
      group: 'card',
      options: {
        list: RESOURCE_TYPES.map(({ title, value }) => ({ title, value })),
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'article',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'card',
      description: 'Shown on the resource card.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      group: 'card',
      description: 'Click "Generate" to create it from the title. Articles open at /resources/<url>, case studies at /customers/<url>.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      group: 'card',
      description: 'Shown on the resource card. One or two sentences.',
      validation: (rule) => [rule.required(), rule.max(260).warning('Long summaries make the cards uneven.')],
    }),

    // Articles & perspectives
    defineField({
      name: 'publishedAt',
      title: 'Published date',
      type: 'date',
      group: 'card',
      description: 'Newest resources are listed first.',
      options: { dateFormat: 'MMMM D, YYYY' },
      hidden: isCaseStudy,
      validation: (rule) =>
        rule.custom((value, context) => (!value && !isCaseStudy(context) ? 'Add a published date' : true)),
    }),
    defineField({
      name: 'datePrecision',
      title: 'Show date as',
      type: 'string',
      group: 'card',
      options: {
        list: [
          { title: 'Full date (July 30, 2026)', value: 'day' },
          { title: 'Month and year (July 2026)', value: 'month' },
        ],
        layout: 'radio',
      },
      initialValue: 'day',
      hidden: isCaseStudy,
    }),
    defineField({
      name: 'readingTime',
      title: 'Reading time (minutes)',
      type: 'number',
      group: 'card',
      hidden: isCaseStudy,
      validation: (rule) => rule.integer().min(1).max(120),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: [{ type: 'person' }],
      group: 'card',
      description: 'Authors are edited under "Authors".',
      hidden: isCaseStudy,
    }),

    // Case studies
    defineField({
      name: 'customerName',
      title: 'Customer name',
      type: 'string',
      group: 'card',
      description: 'Shown large on the featured card, e.g. "Seno Medical".',
      hidden: (ctx) => !isCaseStudy(ctx),
    }),
    defineField({
      name: 'industry',
      title: 'Industry line',
      type: 'string',
      group: 'card',
      description: 'Shown next to the "Case study" label, e.g. "Medical devices · Diagnostic breast imaging".',
      hidden: (ctx) => !isCaseStudy(ctx),
    }),

    // Article page
    defineField({
      name: 'headline',
      title: 'Page heading',
      type: 'string',
      group: ['article', 'caseStudy'],
      description: 'Big heading on the page. Leave empty to use the card title.',
    }),
    defineField({
      name: 'topic',
      title: 'Topic',
      type: 'string',
      group: 'article',
      description: 'Shown before the date on the article page, e.g. "Marketing".',
      hidden: isCaseStudy,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image (optional)',
      type: 'figure',
      group: 'article',
      hidden: isCaseStudy,
    }),
    defineField({
      name: 'body',
      title: 'Article text',
      type: 'articleBody',
      group: 'article',
      description: 'Use the toolbar for headings, lists and links. "+" adds an image, note box, table or numbered steps.',
      hidden: isCaseStudy,
    }),
    defineField({
      name: 'sources',
      title: 'Sources',
      type: 'array',
      group: 'article',
      hidden: isCaseStudy,
      of: [
        defineArrayMember({
          name: 'source',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Source', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'url', title: 'Link (optional)', type: 'url' }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({
      name: 'originalSource',
      title: 'Originally published on',
      type: 'object',
      group: 'article',
      description: 'Adds "Originally published on LinkedIn." below the article.',
      hidden: isCaseStudy,
      options: { columns: 2 },
      fields: [
        defineField({ name: 'platform', title: 'Where', type: 'string', initialValue: 'LinkedIn' }),
        defineField({ name: 'url', title: 'Link', type: 'url' }),
      ],
    }),
    defineField({
      name: 'related',
      title: '"Keep reading" articles',
      type: 'array',
      group: 'article',
      description: 'Pick up to 2. Leave empty to show the 2 newest other articles automatically.',
      hidden: isCaseStudy,
      of: [
        {
          type: 'reference',
          to: [{ type: 'resource' }],
          options: {
            // Only articles/perspectives, and never the article itself
            filter: ({ document }) => ({
              filter: 'resourceType != "caseStudy" && _id != $id',
              params: { id: document._id.replace(/^drafts\./, '') },
            }),
          },
        },
      ],
      validation: (rule) => rule.max(2).unique(),
    }),

    defineField({
      name: 'caseStudyPage',
      title: 'Case study page',
      type: 'caseStudyPage',
      group: 'caseStudy',
      options: { collapsible: false },
      hidden: (ctx) => !isCaseStudy(ctx),
    }),

    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
      group: 'seo',
      description: 'Leave empty to use the card title and summary.',
    }),
  ],
  orderings: [
    { title: 'Newest first', name: 'publishedDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Title A–Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', type: 'resourceType', date: 'publishedAt', precision: 'datePrecision', customer: 'customerName' },
    prepare: ({ title, type, date, precision, customer }) => ({
      title,
      subtitle: [resourceTypeTitle(type), type === 'caseStudy' ? customer : formatResourceDate(date, precision)]
        .filter(Boolean)
        .join(' · '),
    }),
  },
})
