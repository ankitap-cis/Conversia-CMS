import styles from "./Home.module.css";
import HeroSection from "./HeroSection";
import WorkFlowSection from "./WorkFlowSection";
import PrioritiesSection from "./PrioritiesSection";
import HowItWorksSection from "./HowItWorks";
import PlatformSection from "./PlatformSection";
import CustomerStorySection from "./CustomerStorySection";
import WhySection from "./WhySection";
import ServicesSection from "./ServicesSection";
import CtaSection from "./CtaSection";

// Sanity `homePage.sections[]._type` -> component.
// To add a section: create its schema in sanity/schemaTypes/sections, add it to
// homePage.sections, then map it here.
const sectionComponents = {
  heroSection: HeroSection,
  workflowSection: WorkFlowSection,
  prioritiesSection: PrioritiesSection,
  howItWorksSection: HowItWorksSection,
  platformSection: PlatformSection,
  customerStorySection: CustomerStorySection,
  whySection: WhySection,
  servicesSection: ServicesSection,
  ctaSection: CtaSection,
};

export default function Home({ data }) {
  return (
    <main className={styles.scope}>
      {data?.sections?.map((section) => {
        const Component = sectionComponents[section._type];
        if (!Component) {
          if (process.env.NODE_ENV !== "production") {
            console.warn(`No component for Sanity section type: ${section._type}`);
          }
          return null;
        }
        return <Component key={section._key} data={section} />;
      })}
    </main>
  );
}
