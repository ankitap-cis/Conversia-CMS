import Image from "next/image";
import Link from "next/link";

const HowItWorksSection = ({ data }) => {
    if (!data) return null;
    const { title, description, explanation, diagram, diagramAlt, swipeHint, steps = [], quote, link } = data;

    return (
        <section id="how-it-works" className="scroll-mt-20 bg-[#f0edf5] py-16 md:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <header className="mx-auto max-w-3xl text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#4c2a85]">
                        {title}
                    </p>
                    {title && (
                        <h2 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#4c2a85] md:text-5xl">
                            {description}
                        </h2>
                    )}
                    {explanation && (
                        <p className="mt-5 text-lg leading-8 text-slate-700">{explanation}</p>
                    )}
                </header>

                {diagram?.url && (
                    <div className="mt-10 overflow-x-auto rounded-xl bg-white shadow-sm">
                        <Image
                            className="h-auto w-full min-w-180"
                            src={diagram.url}
                            alt={diagramAlt || ""}
                            width={diagram.width || 1500}
                            height={diagram.height || 900}
                            sizes="(max-width: 768px) 720px, 1200px"
                        />
                    </div>
                )}

                {swipeHint && (
                    <p className="mt-3 text-center text-sm text-slate-500 md:hidden">{swipeHint}</p>
                )}

                {steps.length > 0 && (
                    <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-3">
                        {steps.map((step) => (
                            <div key={step._key} className="border-t border-[#c9c4d8] pt-6">
                                <h3 className="text-xl font-bold text-[#4c2a85]">{step.title}</h3>
                                {step.description && (
                                    <p className="mt-3 text-[15px] leading-7 text-slate-700">{step.description}</p>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {quote?.text && (
                    <figure className="mx-auto mt-10 max-w-3xl border-l-4 border-[#b5451f] pl-6">
                        <blockquote className="font-serif text-2xl leading-snug text-[#4c2a85]">
                            “{quote.text}”
                        </blockquote>
                        <figcaption className="mt-3 text-sm text-slate-600">
                            {quote.author && <b className="mr-2 text-slate-900">{quote.author}</b>}
                            {quote.role}
                        </figcaption>
                    </figure>
                )}

                {link?.text && (
                    <div className="mt-6 text-center">
                        <Link
                            href={link.href || "#"}
                            className="group inline-flex items-center gap-2 font-bold text-[#4c2a85] hover:underline"
                        >
                            {link.text}
                            <span aria-hidden="true" className="text-[#b5451f] transition group-hover:translate-x-1">→</span>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default HowItWorksSection;