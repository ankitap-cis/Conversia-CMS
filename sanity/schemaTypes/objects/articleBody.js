import { defineArrayMember, defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons/Image'
import { InfoOutlineIcon } from '@sanity/icons/InfoOutline'
import { ThListIcon } from '@sanity/icons/ThList'
import { OlistIcon } from '@sanity/icons/Olist'

const BOLD_HINT = 'Wrap words in **double asterisks** to make them bold.'

// Image (or chart) with optional heading and note. Used in the article body and as cover.
export const figureType = defineType({
  name: 'figure',
  title: 'Image',
  type: 'object',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      description: 'Until an image is uploaded, this block is not shown on the website.',
      validation: (rule) => rule.required().warning('Upload the image — until then this block is hidden on the website.'),
    }),
    defineField({
      name: 'alt',
      title: 'Image description (alt text)',
      type: 'text',
      rows: 3,
      description: 'Describe what the image shows, for screen readers and Google.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'title', title: 'Heading above image (optional)', type: 'string' }),
    defineField({ name: 'note', title: 'Note below image (optional)', type: 'string', description: BOLD_HINT }),
  ],
  preview: {
    select: { title: 'title', alt: 'alt', media: 'image' },
    prepare: ({ title, alt, media }) => ({
      title: title || alt || 'Image',
      subtitle: media ? 'Image' : '⚠ Image not uploaded yet',
      media: media ?? ImageIcon,
    }),
  },
})

export const calloutType = defineType({
  name: 'callout',
  title: 'Note box',
  type: 'object',
  icon: InfoOutlineIcon,
  fields: [defineField({ name: 'text', title: 'Text', type: 'text', rows: 3, validation: (rule) => rule.required() })],
  preview: {
    select: { title: 'text' },
    prepare: ({ title }) => ({ title, subtitle: 'Note box' }),
  },
})

export const dataTableType = defineType({
  name: 'dataTable',
  title: 'Table',
  type: 'object',
  icon: ThListIcon,
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Sub-heading', type: 'string' }),
    defineField({
      name: 'columns',
      title: 'Column headings',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(2),
    }),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      description: `Each row needs one cell per column, in the same order. ${BOLD_HINT}`,
      of: [
        defineArrayMember({
          name: 'tableRow',
          title: 'Row',
          type: 'object',
          fields: [defineField({ name: 'cells', title: 'Cells', type: 'array', of: [{ type: 'text', rows: 2 }] })],
          preview: {
            select: { cells: 'cells' },
            prepare: ({ cells }) => ({ title: cells?.[0]?.replace(/\*\*/g, '') || 'Row', subtitle: cells?.slice(1).join(' | ') }),
          },
        }),
      ],
      validation: (rule) =>
        rule.custom((rows, { parent }) => {
          const count = parent?.columns?.length ?? 0
          const bad = (rows ?? []).findIndex((row) => (row.cells?.length ?? 0) !== count)
          return bad === -1 ? true : `Row ${bad + 1} has ${rows[bad].cells?.length ?? 0} cells but there are ${count} columns`
        }),
    }),
    defineField({
      name: 'numberRows',
      title: 'Number the rows (1, 2, 3…)',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'highlightColumn',
      title: 'Highlight column number (optional)',
      type: 'number',
      description: 'Gives one column a light yellow background, e.g. 3 for the third column.',
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({ name: 'note', title: 'Note below table', type: 'string', description: BOLD_HINT }),
  ],
  preview: {
    select: { title: 'title', rows: 'rows' },
    prepare: ({ title, rows }) => ({ title: title || 'Table', subtitle: `Table · ${rows?.length ?? 0} rows` }),
  },
})

export const stepsListType = defineType({
  name: 'stepsList',
  title: 'Numbered steps box',
  type: 'object',
  icon: OlistIcon,
  fields: [
    defineField({ name: 'title', title: 'Heading', type: 'string' }),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      validation: (rule) => rule.min(1),
      of: [
        defineArrayMember({
          name: 'step',
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        }),
      ],
    }),
    defineField({ name: 'note', title: 'Note below', type: 'string', description: BOLD_HINT }),
  ],
  preview: {
    select: { title: 'title', steps: 'steps' },
    prepare: ({ title, steps }) => ({ title: title || 'Steps', subtitle: `Numbered steps · ${steps?.length ?? 0}` }),
  },
})

// The article text: paragraphs, headings, lists, links + the blocks above
export const articleBodyType = defineType({
  name: 'articleBody',
  title: 'Article text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h2' },
        { title: 'Sub-heading', value: 'h3' },
      ],
      lists: [
        { title: 'Bullet list', value: 'bullet' },
        { title: 'Numbered list', value: 'number' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'string',
                description: 'A page on this site (/pricing) or a full URL (https://…). External links open in a new tab.',
                validation: (rule) =>
                  rule.required().custom((value) =>
                    !value || /^(\/|#|https?:\/\/|mailto:)/.test(value) ? true : 'Start with "/", "#", "https://" or "mailto:"',
                  ),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: 'figure' }),
    defineArrayMember({ type: 'callout' }),
    defineArrayMember({ type: 'dataTable' }),
    defineArrayMember({ type: 'stepsList' }),
  ],
})
