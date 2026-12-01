import { defineArrayMember, defineType } from 'sanity'

// A single short paragraph where editors may only bold/italicise words.
export const richTextLiteType = defineType({
  name: 'richTextLite',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{ title: 'Normal', value: 'normal' }],
      lists: [],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [],
      },
    }),
  ],
})
