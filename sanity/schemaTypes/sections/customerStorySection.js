import { defineField, defineType } from 'sanity'
import { UsersIcon } from '@sanity/icons/Users'

export const customerStorySection = defineType({
  name: 'customerStorySection',
  title: 'Customer Story Section',
  type: 'object',
  icon: UsersIcon,
  groups: [
    { name: 'story', title: 'Story', default: true },
    { name: 'more', title: 'More quotes' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'story' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', group: 'story', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Intro paragraph', type: 'text', rows: 4, group: 'story' }),
    defineField({ name: 'pullText', title: 'Highlighted line', type: 'string', group: 'story' }),
    defineField({
      name: 'testimonials',
      title: 'Quotes',
      type: 'array',
      group: 'story',
      of: [{ type: 'testimonial' }],
      validation: (rule) => rule.max(6),
    }),
    defineField({ name: 'link', title: 'Story link', type: 'link', group: 'story' }),
    defineField({ name: 'moreTitle', title: 'Heading', type: 'string', group: 'more' }),
    defineField({
      name: 'moreTestimonials',
      title: 'Quotes',
      type: 'array',
      group: 'more',
      of: [{ type: 'testimonial' }],
      validation: (rule) => rule.max(6),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title, subtitle: 'Customer story' }),
  },
})
