import { defineField, defineType } from 'sanity'
import { LinkIcon } from '@sanity/icons/Link'

// Reusable "text + URL" link. Accepts site paths (/pricing), anchors (#how-it-works),
// full URLs (https://…) and mailto:/tel: links.
export const linkType = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  icon: LinkIcon,
  options: { columns: 2 },
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'URL',
      type: 'string',
      description: 'A page on this site (/pricing), a section (#how-it-works), or a full URL (https://…).',
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return true
          return /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value)
            ? true
            : 'Start with "/", "#", "https://", "mailto:" or "tel:"'
        }),
    }),
  ],
  preview: {
    select: { title: 'text', subtitle: 'href' },
  },
})
