import { defineField, defineType } from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Page title',
      type: 'string',
      description: 'Shown in the browser tab and in Google results. Aim for under 60 characters.',
      validation: (rule) => rule.max(70).warning('Long titles get cut off in search results.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Shown under the title in Google results. Aim for 120–160 characters.',
      validation: (rule) => rule.max(170).warning('Long descriptions get cut off in search results.'),
    }),
  ],
})
