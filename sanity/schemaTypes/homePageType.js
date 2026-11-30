import { defineType, defineField } from 'sanity';

export const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',

  fields: [
    defineField({
      name: 'sections',
      title: 'Homepage Sections',
      type: 'array',
      of: [
        { type: 'heroSection' },
        { type: 'workflowSection' },
        { type: 'prioritiesSection' },
        { type: 'howItWorksSection' },
      ],
    }),
  ],

  // moved out of the field, now at the document level
  preview: {
    select: {
      heroHeading: 'sections.0.heading',
      firstTitle: 'sections.0.title',
    },
    prepare({ heroHeading, firstTitle }) {
      return {
        title: 'Home Page',
        subtitle: heroHeading || firstTitle || 'No sections yet',
      }
    },
  },
});