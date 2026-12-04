import { groq } from "next-sanity";

export const homePageQuery = groq`
  *[_type == "homePage" && _id == "homePage"][0] {
   title,
    seo {
      meta_title,
      meta_description,
      canonical_url,
      robots,
      og_title,
      og_description,
      "og_image": og_image.asset->url,
      schema_json
    },
    sections[] {
      _type,
      _key,
      ...,
      _type == "heroSection" => {
        "heroImageUrl": heroImage.asset->url
      },
      _type == "workflowSection" => {
        "diagram": diagram {
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      },
      _type == "prioritiesSection" => {
        items[]{ _key, icon, title, description, href }
      },
      _type == "howItWorksSection" => {
        "diagram": diagram {
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        },
        steps[]{ _key, title, description }
      }
    }
  }
`;