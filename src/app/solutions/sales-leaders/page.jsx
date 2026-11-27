import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "AI for MedTech Sales Leaders · Conversia AI",
  description: "Put your best sales expertise behind every seller.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["sales-leaders"]} />;
}
