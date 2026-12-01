// Shared by the Sanity schema/Studio and the website so labels and URLs stay in sync.
// Order here = order of the filter buttons on /resources.
export const RESOURCE_TYPES = [
  { value: 'caseStudy', title: 'Case study', plural: 'Case studies' },
  { value: 'article', title: 'Article', plural: 'Articles' },
  { value: 'perspective', title: 'Perspective', plural: 'Perspectives' },
]

export const resourceTypeTitle = (value) => RESOURCE_TYPES.find((t) => t.value === value)?.title ?? ''

// Case studies live under /customers, everything else under /resources
export const resourceHref = ({ resourceType, slug }) =>
  resourceType === 'caseStudy' ? `/customers/${slug}` : `/resources/${slug}`

// "July 30, 2026" or, with month precision, "April 2026"
export function formatResourceDate(date, precision = 'day') {
  if (!date) return ''
  const options = precision === 'month'
    ? { month: 'long', year: 'numeric', timeZone: 'UTC' }
    : { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }
  return new Intl.DateTimeFormat('en-US', options).format(new Date(`${date}T00:00:00Z`))
}
