import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "AI for MedTech Enablement and Training · Conversia AI",
  description: "Connect company knowledge, interactive learning, realistic practice, and feedback.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["enablement-training"]} />;
}
