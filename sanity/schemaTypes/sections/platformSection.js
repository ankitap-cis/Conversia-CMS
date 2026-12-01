import { defineArrayMember, defineField, defineType } from 'sanity'
import { ThLargeIcon } from '@sanity/icons/ThLarge'

const capability = defineArrayMember({
  name: 'capability',
  title: 'Capability',
  type: 'object',
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'example', title: 'Example preview' },
  ],
  fields: [
    defineField({ name: 'icon', title: 'Icon', type: 'iconName', group: 'card' }),
    defineField({ name: 'title', title: 'Title', type: 'string', group: 'card', validation: (rule) => rule.required() }),
    defineField({ name: 'summary', title: 'Short description', type: 'text', rows: 2, group: 'card' }),
    defineField({
      name: 'href',
      title: 'Page link',
      type: 'string',
      group: 'card',
      description: 'Page for the "Explore …" link, e.g. /prepare/pre-call-plan',
    }),
    defineField({
      name: 'moment',
      title: 'The moment',
      type: 'string',
      group: 'example',
      description: 'The situation the user types in (left bubble of the example).',
    }),
    defineField({
      name: 'outputs',
      title: 'Example output',
      type: 'array',
      group: 'example',
      description: 'What Conversia answers — up to 3 label/text rows.',
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          name: 'outputRow',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'label', subtitle: 'text' } },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'summary' },
  },
})

export const platformSection = defineType({
  name: 'platformSection',
  title: 'Platform Tabs Section',
  type: 'object',
  icon: ThLargeIcon,
  groups: [
    { name: 'heading', title: 'Heading', default: true },
    { name: 'tabs', title: 'Tabs' },
    { name: 'footer', title: 'Bottom' },
    { name: 'labels', title: 'Small labels' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'heading' }),
    defineField({ name: 'title', title: 'Heading', type: 'string', group: 'heading', validation: (rule) => rule.required() }),
    defineField({
      name: 'description',
      title: 'Intro paragraph',
      type: 'richTextLite',
      group: 'heading',
      description: 'Select words and press Ctrl/Cmd + B to make them bold.',
    }),
    defineField({
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      group: 'tabs',
      validation: (rule) => rule.min(1),
      of: [
        defineArrayMember({
          name: 'platformTab',
          title: 'Tab',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Tab label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'title', title: 'Panel heading', type: 'string' }),
            defineField({
              name: 'capabilities',
              title: 'Capabilities',
              type: 'array',
              of: [capability],
              validation: (rule) => rule.min(1),
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'title' },
          },
        }),
      ],
    }),
    defineField({
      name: 'foundation',
      title: 'Foundation strip',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({ name: 'label', title: 'Label', type: 'string' }),
        defineField({ name: 'items', title: 'Items', type: 'array', of: [{ type: 'string' }] }),
      ],
    }),
    defineField({ name: 'link', title: 'Bottom link', type: 'link', group: 'footer' }),
    defineField({
      name: 'hint',
      title: 'Hint under panel heading',
      type: 'string',
      group: 'labels',
      initialValue: 'Select a capability to see an example.',
    }),
    defineField({ name: 'momentLabel', title: '"The moment" label', type: 'string', group: 'labels', initialValue: 'The moment' }),
    defineField({ name: 'contextLabel', title: '"Draws on" label', type: 'string', group: 'labels', initialValue: 'Draws on' }),
    defineField({
      name: 'contextText',
      title: '"Draws on" text',
      type: 'string',
      group: 'labels',
      initialValue: 'CRM · company intelligence · approved guidance',
    }),
    defineField({
      name: 'exploreLabel',
      title: 'Link prefix',
      type: 'string',
      group: 'labels',
      description: 'Shown before the capability name, e.g. "Explore" → "Explore Pre-Call Plan →".',
      initialValue: 'Explore',
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title, subtitle: 'Platform tabs' }),
  },
})
