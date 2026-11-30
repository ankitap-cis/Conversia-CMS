import Link from "next/link";
import { Repeat, TrendingUp, Flag, Target, Clock, Expand } from "lucide-react";

const icons = {
    repeat: Repeat,
    "trending-up": TrendingUp,
    flag: Flag,
    target: Target,
    clock: Clock,
    expand: Expand,
};

const PrioritiesSection = ({ data }) => {
    if (!data) return null;
    const { title, description, pullText, items = [], cta } = data;

    return (
        <section className="py-16 md:py-20">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <header className="mx-auto max-w-3xl text-center">
                    {title && (
                        <h2 className="font-serif text-4xl tracking-tight text-[#4c2a85] md:text-5xl">
                            {title}
                        </h2>
                    )}
                    {description && (
                        <p className="mt-4 text-lg leading-8 text-slate-700">{description}</p>
                    )}
                    {pullText && (
                        <p className="mt-6 text-lg font-bold text-[#4c2a85]">{pullText}</p>
                    )}
                </header>

                {items.length > 0 && (
                    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => {
                            const Icon = icons[item.icon];
                            return (
                                <Link
                                    key={item._key}
                                    href={item.href || "#"}
                                    className="group rounded-lg border border-[#c9c4d8] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    {Icon && (
                                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-[#7b4fd1] to-[#4c2a85] text-white">
                                            <Icon className="h-5 w-5" strokeWidth={2} />
                                        </span>
                                    )}
                                    <h3 className="mt-4 text-lg font-bold text-[#4c2a85]">
                                        {item.title}
                                        <span aria-hidden="true" className="ml-2 text-[#b5451f] transition group-hover:translate-x-1 inline-block">
                                            →
                                        </span>
                                    </h3>
                                    {item.description && (
                                        <p className="mt-2 text-[15px] leading-6 text-slate-700">
                                            {item.description}
                                        </p>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                )}

                {cta?.text && (
                    <div className="mt-10 flex justify-center">
                        <Link
                            href={cta.link || "#"}
                            className="rounded-sm bg-[#b5451f] px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#9a3a19]"
                        >
                            {cta.text}
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PrioritiesSection;