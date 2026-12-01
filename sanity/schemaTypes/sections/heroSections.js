import { defineType, defineField } from 'sanity';
import { RocketIcon } from '@sanity/icons/Rocket'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'object',
  icon: RocketIcon,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
      description: 'Small label above the heading.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
          ],
          preview: { select: { title: 'title', subtitle: 'description' } },
        },
      ],
    }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'object',
      fields: [
        { name: 'text', title: 'Text', type: 'string' },
        { name: 'link', title: 'Link', type: 'string' },
      ],
    }),
    defineField({
      name: 'secondaryButton',
      title: 'Secondary Button',
      type: 'object',
      fields: [
        { name: 'text', title: 'Text', type: 'string' },
        { name: 'link', title: 'Link', type: 'string' },
      ],
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'imageAlt',
      title: 'Image Alt Text',
      type: 'string',
      description: 'Describe the image (and card) for screen readers.',
    }),
    // Pre-call plan card
    defineField({
      name: 'preCallCard',
      title: 'Pre-Call Plan Card',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Card Title',
          type: 'string',
        }),
        defineField({
          name: 'items',
          title: 'Card Items',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  title: 'Label',
                  type: 'string',
                }),
                defineField({
                  name: 'description',
                  title: 'Description',
                  type: 'text',
                }),
              ],
              preview: {
                select: {
                  title: 'label',
                  subtitle: 'description',
                },
              },
            },
          ],
        }),
        defineField({
          name: 'groundingLabel',
          title: 'Grounding Label',
          type: 'string',
        }),
        defineField({
          name: 'groundingSources',
          title: 'Grounding Sources',
          type: 'string',
          description: 'Separate sources using a middle dot.',
        }),
      ],
    }),

    // Industries
    defineField({
      name: 'industries',
      title: 'Industries',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'Section Label',
          type: 'string',
        }),
        defineField({
          name: 'items',
          title: 'Industry List',
          type: 'array',
          of: [{ type: 'string' }],
        }),
      ],
    }),
  ],
  preview: {
    select: { title: 'heading', media: 'heroImage' },
    prepare: ({ title, media }) => ({ title, subtitle: 'Hero', media }),
  },
});
