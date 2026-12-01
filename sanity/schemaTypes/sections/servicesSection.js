import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'

export const servicesSection = defineType({
  name: 'servicesSection',
  title: 'Services Section',
  type: 'object',
  icon: CogIcon,
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Intro paragraph', type: 'text', rows: 3 }),
    defineField({
      name: 'cards',
      title: 'Service cards',
      type: 'array',
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          name: 'serviceCard',
          type: 'object',
          fields: [
            defineField({ name: 'icon', title: 'Icon', type: 'iconName' }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
            defineField({ name: 'link', title: 'Link', type: 'link' }),
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title, subtitle: 'Services' }),
  },
})
