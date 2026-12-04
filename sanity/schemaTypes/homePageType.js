import { defineField, defineType } from 'sanity'
import { HomeIcon } from '@sanity/icons/Home'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Home Page',
    }),
    defineField({
      name: 'sections',
      title: 'Homepage Sections',
      type: 'array',
      group: 'content',
      description: 'Sections appear on the page in this order. Drag to reorder.',
      of: [
        { type: 'heroSection' },
        { type: 'workflowSection' },
        { type: 'prioritiesSection' },
        { type: 'howItWorksSection' },
        { type: 'platformSection' },
        { type: 'customerStorySection' },
        { type: 'whySection' },
        { type: 'servicesSection' },
        { type: 'ctaSection' },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'seo',
    }),
  ],

  preview: {
    prepare: () => ({ title: 'Home Page' }),
  },
})
