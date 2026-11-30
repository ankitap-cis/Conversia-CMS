import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './sanity/schemaTypes';
import { visionTool } from '@sanity/vision';

console.log("🚀 ~ process.env.NEXT_PUBLIC_SANITY_PROJECT_ID:", process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
console.log("🚀 ~ process.env.NEXT_PUBLIC_SANITY_DATASET:", process.env.NEXT_PUBLIC_SANITY_DATASET)

const singletonTypes = ['homePage']

export default defineConfig({
  name: 'default',
  title: 'Conversia CMS',
  projectId: 'gw92rsfm',
  dataset: 'conversia',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
  perspective: "published",
  useCdn: false,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Home Page')
              .id('homePage')
              .child(
                S.document()
                  .schemaType('homePage')
                  .documentId('homePage')
              ),
            // other document types:
            ...S.documentTypeListItems().filter(
              (item) => !singletonTypes.includes(item.getId())
            ),
          ]),
    }),
    visionTool({ defaultApiVersion: '2025-02-19' }),

  ],
  document: {
    // hide "New document" for the singleton
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((t) => !singletonTypes.includes(t.templateId))
        : prev,
    // remove delete/duplicate actions
    actions: (prev, { schemaType }) =>
      singletonTypes.includes(schemaType)
        ? prev.filter(({ action }) => action && !['unpublish', 'delete', 'duplicate'].includes(action))
        : prev,
  },
})