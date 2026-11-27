import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "Free Up Selling Time with AI · Conversia AI",
  description: "Reduce routine work so sales teams spend more time with customers.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["free-up-selling-time"]} />;
}
