import { defineType, defineField } from "sanity";
import { UlistIcon } from "@sanity/icons/Ulist"

export const howItWorksSection = defineType({
    name: "howItWorksSection",
    title: "How It Works Section",
    type: "object",
    icon: UlistIcon,
    fields: [
        defineField({ name: "title", title: "Eyebrow", type: "string", description: "Small label above the heading, e.g. \"How it works\"." }),
        defineField({ name: "description", title: "Heading", type: "string", validation: (r) => r.required() }),
        defineField({ name: "explanation", title: "Intro paragraph", type: "text", rows: 4 }),
        defineField({
            name: "diagram",
            title: "Diagram image",
            type: "image",
            options: { hotspot: false },
        }),
        defineField({ name: "diagramAlt", title: "Diagram alt text", type: "string" }),
        defineField({ name: "swipeHint", title: "Mobile swipe hint", type: "string" }),
        defineField({
            name: "steps",
            title: "Info columns",
            type: "array",
            validation: (r) => r.max(3),
            of: [
                {
                    type: "object",
                    name: "step",
                    fields: [
                        defineField({ name: "title", type: "string", validation: (r) => r.required() }),
                        defineField({ name: "description", type: "text", rows: 4 }),
                    ],
                    preview: { select: { title: "title", subtitle: "description" } },
                },
            ],
        }),
        defineField({
            name: "quote",
            type: "object",
            fields: [
                defineField({ name: "text", type: "text", rows: 2 }),
                defineField({ name: "author", type: "string" }),
                defineField({ name: "role", type: "string" }),
            ],
        }),
        defineField({
            name: "link",
            title: "Bottom link",
            type: "object",
            fields: [
                defineField({ name: "text", type: "string" }),
                defineField({ name: "href", type: "string" }),
            ],
        }),
    ],
    preview: {
        select: { title: "description", media: "diagram" },
        prepare: ({ title, media }) => ({ title, subtitle: "How It Works", media }),
    },
});