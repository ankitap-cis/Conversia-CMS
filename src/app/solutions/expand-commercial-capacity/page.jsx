import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "Expand Commercial Capacity with AI · Conversia AI",
  description: "Help commercial teams produce more high-quality work without adding headcount.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["expand-commercial-capacity"]} />;
}
