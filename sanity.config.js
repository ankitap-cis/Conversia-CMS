import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './sanity/schemaTypes'
import { singletonTypes, structure } from './sanity/structure'

// The Studio is bundled by Vite: only SANITY_STUDIO_* env vars are exposed here.
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'gw92rsfm'
const dataset = process.env.SANITY_STUDIO_DATASET || 'conversia'

export default defineConfig({
  name: 'default',
  title: 'Conversia CMS',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: '2025-02-19' })],
  schema: {
    types: schemaTypes,
    templates: (templates) => [
      // Singletons are never created by hand
      ...templates.filter(({ schemaType }) => !singletonTypes.includes(schemaType)),
      // Used by the Articles / Perspectives / Case studies lists to preset the type
      {
        id: 'resource-by-type',
        title: 'Resource of type',
        schemaType: 'resource',
        parameters: [{ name: 'type', type: 'string' }],
        value: ({ type }) => ({ resourceType: type }),
      },
    ],
  },
  document: {
    // Keep the global "+ Create" menu to plain document types
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global' ? prev.filter((item) => item.templateId !== 'resource-by-type') : prev,
    // Singletons can only be edited and published — no delete/duplicate/unpublish
    actions: (prev, { schemaType }) =>
      singletonTypes.includes(schemaType)
        ? prev.filter(({ action }) => action && !['unpublish', 'delete', 'duplicate'].includes(action))
        : prev,
  },
})
