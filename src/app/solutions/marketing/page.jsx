import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "AI for MedTech Marketing Teams · Conversia AI",
  description: "Turn approved intelligence into scalable commercial content and field support.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["marketing"]} />;
}
