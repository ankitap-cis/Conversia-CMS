import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "Maximize Launch Impact with AI · Conversia AI",
  description: "Create stronger launch execution with company-grounded commercial workflows.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["maximize-launch-impact"]} />;
}
