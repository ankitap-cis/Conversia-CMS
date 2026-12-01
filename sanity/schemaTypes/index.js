// Documents
import { homePageType } from './homePageType'
import { resourcesPageType } from './documents/resourcesPage'
import { resourceType } from './documents/resource'
import { personType } from './documents/person'

// Reusable objects
import { articleBodyType, calloutType, dataTableType, figureType, stepsListType } from './objects/articleBody'
import { caseStudyTypes } from './objects/caseStudy'
import { iconNameType } from './objects/iconName'
import { linkType } from './objects/link'
import { richTextLiteType } from './objects/richTextLite'
import { seoType } from './objects/seo'
import { testimonialType } from './objects/testimonial'

// Page sections
import { heroSection } from './sections/heroSections'
import { workflowSection } from './sections/workflowSection'
import { prioritiesSection } from './sections/prioritiesSection'
import { howItWorksSection } from './sections/howItWorksSection'
import { platformSection } from './sections/platformSection'
import { customerStorySection } from './sections/customerStorySection'
import { whySection } from './sections/whySection'
import { servicesSection } from './sections/servicesSection'
import { ctaSection } from './sections/ctaSection'

export const schemaTypes = [
  homePageType,
  resourcesPageType,
  resourceType,
  personType,

  articleBodyType,
  calloutType,
  dataTableType,
  figureType,
  stepsListType,
  ...caseStudyTypes,
  iconNameType,
  linkType,
  richTextLiteType,
  seoType,
  testimonialType,

  heroSection,
  workflowSection,
  prioritiesSection,
  howItWorksSection,
  platformSection,
  customerStorySection,
  whySection,
  servicesSection,
  ctaSection,
]
