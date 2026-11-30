import { defineType, defineField } from "sanity";

export const prioritiesSection = defineType({
  name: "prioritiesSection",
  title: "Priorities Section",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "pullText", title: "Highlighted line", type: "string" }),
    defineField({
      name: "items",
      title: "Priority cards",
      type: "array",
      validation: (r) => r.min(1).max(9),
      of: [
        {
          type: "object",
          name: "priorityItem",
          fields: [
            defineField({
              name: "icon",
              type: "string",
              options: {
                layout: "dropdown",
                list: [
                  { title: "Repeat", value: "repeat" },
                  { title: "Trending up", value: "trending-up" },
                  { title: "Flag", value: "flag" },
                  { title: "Target", value: "target" },
                  { title: "Clock", value: "clock" },
                  { title: "Expand", value: "expand" },
                ],
              },
            }),
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "description", type: "text", rows: 3 }),
            defineField({ name: "href", title: "Link", type: "string" }),
          ],
          preview: { select: { title: "title", subtitle: "description" } },
        },
      ],
    }),
    defineField({
      name: "cta",
      title: "Button",
      type: "object",
      fields: [
        defineField({ name: "text", type: "string" }),
        defineField({ name: "link", type: "string" }),
      ],
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({ title, subtitle: "Priorities" }),
  },
});