import { defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons/User'

// Article authors. Edit once here and every article byline / author box updates.
export const personType = defineType({
  name: 'person',
  title: 'Author',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description: 'Shown after the name in the article byline, e.g. "Founder and CEO, Conversia AI".',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      description: 'Square photo works best. Without a photo the initials are shown.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'bio',
      title: 'Short bio',
      type: 'text',
      rows: 3,
      description: 'Shown in the author box at the end of each article.',
    }),
    defineField({ name: 'link', title: 'Link in author box', type: 'link' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'role', media: 'photo' },
  },
})
