import { defineField, defineType } from 'sanity'
import { BookIcon } from '@sanity/icons/Book'

export const resourcesPageType = defineType({
  name: 'resourcesPage',
  title: 'Resources Page',
  type: 'document',
  icon: BookIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'articles', title: 'Article pages' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'content' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required() }),
    defineField({ name: 'summary', title: 'Intro paragraph', type: 'text', rows: 3, group: 'content' }),
    defineField({
      name: 'featured',
      title: 'Featured resource',
      type: 'reference',
      to: [{ type: 'resource' }],
      group: 'content',
      description: 'Shown as the large card above the list. The resources themselves are edited under "Resources".',
    }),
    defineField({
      name: 'featuredLinkText',
      title: 'Featured card link text',
      type: 'string',
      group: 'content',
      initialValue: 'Read the story',
    }),
    defineField({ name: 'cta', title: 'Bottom call to action', type: 'ctaSection', group: 'content' }),
    defineField({
      name: 'articleCta',
      title: 'Call to action on every article',
      type: 'ctaSection',
      group: 'articles',
      description:
        'Shown at the end of each article. The button link automatically gets "source=resources-<article url>" added, so you can see which article a lead came from.',
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: {
    prepare: () => ({ title: 'Resources Page' }),
  },
})
