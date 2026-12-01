import { defineField, defineType } from 'sanity'
import { CommentIcon } from '@sanity/icons/Comment'

export const testimonialType = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'object',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Short theme shown above the quote, e.g. "Win More".',
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      description: 'Without quotation marks — they are added automatically.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'role', title: 'Role / company', type: 'string' }),
  ],
  preview: {
    select: { label: 'label', quote: 'quote', name: 'name' },
    prepare: ({ label, quote, name }) => ({
      title: label ? `${label} — ${name}` : name,
      subtitle: quote,
    }),
  },
})
