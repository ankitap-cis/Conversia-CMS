import Image from "next/image";
import { Layers } from "lucide-react";

const WorkFlowSection = ({ data }) => {
  if (!data) return null;

  const { title, description, diagram, diagramAlt, swipeHint, foundationLabel } = data;

  return (
    <section className="bg-[#f0eef4] py-16 md:py-24">
      {/* replaces <Container wide> */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* replaces <SectionHeading centered /> */}
        <header className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl tracking-tight text-purple-900 md:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base text-slate-600 md:text-lg">
              {description}
            </p>
          )}
        </header>

        {diagram?.url && (
          <div className="mt-10 overflow-x-auto rounded-2xl bg-white shadow-sm">
            <Image
              className="h-auto w-full min-w-180"
              src={diagram.url}
              alt={diagramAlt || ""}
              width={diagram.width || 1500}
              height={diagram.height || 850}
              sizes="(max-width: 768px) 720px, 1200px"
            />
          </div>
        )}

        {swipeHint && (
          <p className="mt-3 text-center text-sm text-slate-500 md:hidden">
            {swipeHint}
          </p>
        )}

        {foundationLabel && (
          <p className="mx-auto mt-6 flex w-full max-w-5xl items-center justify-center gap-2 rounded-full bg-[#fbf3e1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-800">
            <Layers className="h-4 w-4" />
            {foundationLabel}
          </p>
        )}
      </div>
    </section>
  );
};

export default WorkFlowSection;