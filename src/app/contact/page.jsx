import { Suspense } from "react";
import Contact from "@/components/Contact/Contact";

export const metadata = {
  title: "Contact Conversia AI",
  description: "Tell us about your commercial priority and where practical AI can help.",
};

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <Contact />
    </Suspense>
  );
}
