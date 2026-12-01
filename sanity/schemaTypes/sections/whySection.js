import { defineArrayMember, defineField, defineType } from 'sanity'
import { StarIcon } from '@sanity/icons/Star'

export const whySection = defineType({
  name: 'whySection',
  title: 'Why Conversia Section',
  type: 'object',
  icon: StarIcon,
  groups: [
    { name: 'main', title: 'Heading & cards', default: true },
    { name: 'trust', title: 'Trust strip' },
    { name: 'founder', title: 'Founder' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'main' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', group: 'main', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Intro paragraph', type: 'text', rows: 3, group: 'main' }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      group: 'main',
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          name: 'whyCard',
          type: 'object',
          fields: [
            defineField({ name: 'icon', title: 'Icon', type: 'iconName' }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
            defineField({ name: 'link', title: 'Link (optional)', type: 'link' }),
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        }),
      ],
    }),
    defineField({
      name: 'trust',
      title: 'Trust strip',
      type: 'object',
      group: 'trust',
      fields: [
        defineField({ name: 'title', title: 'Heading', type: 'string' }),
        defineField({
          name: 'items',
          title: 'Items',
          type: 'array',
          of: [
            defineArrayMember({
              name: 'trustItem',
              type: 'object',
              fields: [
                defineField({ name: 'icon', title: 'Icon', type: 'iconName' }),
                defineField({ name: 'label', title: 'Text', type: 'string', validation: (rule) => rule.required() }),
              ],
              preview: { select: { title: 'label' } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'founder',
      title: 'Founder',
      type: 'object',
      group: 'founder',
      fields: [
        defineField({ name: 'name', title: 'Name', type: 'string' }),
        defineField({
          name: 'initials',
          title: 'Initials',
          type: 'string',
          description: 'Shown in the circle, e.g. "JM".',
          validation: (rule) => rule.max(3),
        }),
        defineField({ name: 'role', title: 'Role', type: 'string' }),
        defineField({
          name: 'linkedinUrl',
          title: 'LinkedIn URL',
          type: 'url',
          validation: (rule) => rule.uri({ scheme: ['https'] }),
        }),
        defineField({
          name: 'details',
          title: 'Bio lines',
          type: 'array',
          description: 'Each item is shown on its own line.',
          of: [{ type: 'string' }],
        }),
        defineField({ name: 'link', title: 'Link', type: 'link' }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title, subtitle: 'Why Conversia' }),
  },
})
