import { groq } from "next-sanity";

const resourceCard = groq`
  _id,
  resourceType,
  title,
  "slug": slug.current,
  summary,
  publishedAt,
  datePrecision,
  readingTime,
  "author": author->name,
  customerName,
  industry
`;

const figure = groq`
  ...,
  "image": image.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height }
`;

export const resourcesPageQuery = groq`{
  "page": *[_type == "resourcesPage" && _id == "resourcesPage"][0] {
    eyebrow,
    title,
    summary,
    featuredLinkText,
    cta,
    seo,
    "featured": featured->{ ${resourceCard} }
  },
  "resources": *[_type == "resource" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) {
    ${resourceCard}
  }
}`;

// Slugs of article/perspective pages (case studies live under /customers)
export const articleSlugsQuery = groq`
  *[_type == "resource" && resourceType != "caseStudy" && defined(slug.current)].slug.current
`;

export const articleQuery = groq`{
  "article": *[_type == "resource" && resourceType != "caseStudy" && slug.current == $slug][0] {
    _id,
    resourceType,
    title,
    "slug": slug.current,
    summary,
    publishedAt,
    datePrecision,
    readingTime,
    headline,
    topic,
    seo,
    originalSource,
    sources,
    "author": author->{ name, role, bio, link, "photo": photo.asset->url },
    "coverImage": coverImage { ${figure} },
    body[] {
      ...,
      _type == "figure" => { ${figure} }
    },
    "related": related[]->{ ${resourceCard} }
  },
  "latest": *[_type == "resource" && resourceType != "caseStudy" && defined(slug.current) && slug.current != $slug]
    | order(publishedAt desc)[0...2] { ${resourceCard} },
  "cta": *[_type == "resourcesPage" && _id == "resourcesPage"][0].articleCta
}`;

// Case studies live at /customers/<slug>
export const caseStudySlugsQuery = groq`
  *[_type == "resource" && resourceType == "caseStudy" && defined(slug.current)].slug.current
`;

export const caseStudyQuery = groq`
  *[_type == "resource" && resourceType == "caseStudy" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    summary,
    customerName,
    headline,
    seo,
    "page": caseStudyPage {
      ...,
      "logo": logo.asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height },
      "pdf": pdf.asset->url
    }
  }
`;
