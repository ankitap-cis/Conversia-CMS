// schemaTypes/workflowSection.js
import { defineType, defineField } from 'sanity'
import { ActivityIcon } from '@sanity/icons/Activity'

export const workflowSection = defineType({
  name: 'workflowSection',
  title: 'Workflow Section',
  type: 'object',
  icon: ActivityIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'diagram',
      title: 'Diagram Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'diagramAlt',
      title: 'Diagram Alt Text',
      type: 'string',
      description: 'Describe the diagram for screen readers.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'swipeHint',
      title: 'Mobile Swipe Hint',
      type: 'string',
      description: 'Shown only on small screens.',
    }),
    defineField({
      name: 'foundationLabel',
      title: 'Foundation Label',
      type: 'string',
      description: 'Pill shown under the diagram.',
    }),
  ],
  preview: {
    select: { title: 'title', media: 'diagram' },
    prepare({ title, media }) {
      return { title: title || 'Workflow Section', subtitle: 'Workflow', media }
    },
  },
})