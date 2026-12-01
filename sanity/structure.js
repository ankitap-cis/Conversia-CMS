// https://www.sanity.io/docs/structure-builder-cheat-sheet
import { HomeIcon } from '@sanity/icons/Home'
import { BookIcon } from '@sanity/icons/Book'
import { DocumentsIcon } from '@sanity/icons/Documents'
import { UserIcon } from '@sanity/icons/User'
import { RESOURCE_TYPES } from './lib/resourceTypes'

// Document types that must have exactly one document (fixed _id = type name).
export const singletonTypes = ['homePage', 'resourcesPage']

// Types with their own custom list below (hidden from the generic list)
const customListedTypes = [...singletonTypes, 'resource', 'person']

const singleton = (S, type, title, icon) =>
  S.listItem().title(title).id(type).icon(icon).child(S.document().schemaType(type).documentId(type).title(title))

const resources = (S) =>
  S.listItem()
    .title('Resources')
    .id('resources')
    .icon(DocumentsIcon)
    .child(
      S.list()
        .title('Resources')
        .items([
          S.listItem()
            .title('All resources')
            .id('all-resources')
            .child(
              S.documentTypeList('resource')
                .title('All resources')
                .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }]),
            ),
          S.divider(),
          ...RESOURCE_TYPES.map(({ value, plural }) =>
            S.listItem()
              .title(plural)
              .id(`resources-${value}`)
              .child(
                S.documentList()
                  .title(plural)
                  .schemaType('resource')
                  .filter('_type == "resource" && resourceType == $type')
                  .params({ type: value })
                  .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
                  // "Create" inside e.g. Articles starts a new resource with type = Article
                  .initialValueTemplates([S.initialValueTemplateItem('resource-by-type', { type: value })]),
              ),
          ),
          S.divider(),
          S.listItem().title('Authors').id('authors').icon(UserIcon).child(S.documentTypeList('person').title('Authors')),
        ]),
    )

export const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      singleton(S, 'homePage', 'Home Page', HomeIcon),
      singleton(S, 'resourcesPage', 'Resources Page', BookIcon),
      S.divider(),
      resources(S),
      ...S.documentTypeListItems().filter((item) => !customListedTypes.includes(item.getId())),
    ])
