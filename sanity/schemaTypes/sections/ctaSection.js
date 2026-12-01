import { defineField, defineType } from 'sanity'
import { BulbOutlineIcon } from '@sanity/icons/BulbOutline'

export const ctaSection = defineType({
  name: 'ctaSection',
  title: 'Call to Action Banner',
  type: 'object',
  icon: BulbOutlineIcon,
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Text', type: 'text', rows: 2 }),
    defineField({ name: 'button', title: 'Button', type: 'link' }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title, subtitle: 'Call to action' }),
  },
})
