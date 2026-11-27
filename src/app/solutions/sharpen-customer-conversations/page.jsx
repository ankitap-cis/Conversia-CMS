import SolutionPage from "@/components/Solutions/SolutionPage";
import { solutionPages } from "@/components/Solutions/solutionPages";

export const metadata = {
  title: "Sharpen Customer Conversations with AI · Conversia AI",
  description: "Improve customer conversations with better preparation, messaging, and coaching.",
};

export default function Page() {
  return <SolutionPage page={solutionPages["sharpen-customer-conversations"]} />;
}
