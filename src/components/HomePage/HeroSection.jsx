import { ArrowRight, Check, Layers } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

function HeroSection({ data }) {

    const {
        title,
        benefits = [],
        heading,
        primaryButton,
        secondaryButton,
        heroImageUrl,
        imageAlt,
        preCallCard,
        industries,
    } = data || {}; // Access the first heroSection object

    return (
        <section className="bg-white py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-content px-5">

                {/* Hero Content */}
                <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">

                    {/* Left Content */}
                    <div>
                        <h1 className="max-w-155 font-serif text-[40px] leading-[1.12] tracking-tight text-[#54278f] sm:text-5xl lg:text-[52px]">
                            {heading}
                        </h1>

                        {/* Benefits */}
                        <ul className="mt-8 space-y-5">
                            {benefits?.map((benefit, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <Check
                                        size={21}
                                        strokeWidth={2}
                                        className="mt-1 shrink-0 text-[#54278f]"
                                    />

                                    <p className="text-base leading-relaxed text-[#25223a] sm:text-lg">
                                        <strong className="font-bold">
                                            {benefit.title}:
                                        </strong>{' '}
                                        {benefit.description}
                                    </p>
                                </li>
                            ))}
                        </ul>

                        {/* CTA Buttons */}
                        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                            {primaryButton?.text && (
                                <Link
                                    href={primaryButton.link || '#'}
                                    className="inline-flex items-center justify-center bg-[#bd431f] px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#963419]"
                                >
                                    {primaryButton.text}
                                </Link>
                            )}

                            {secondaryButton?.text && (
                                <Link
                                    href={secondaryButton.link || '#'}
                                    className="group inline-flex items-center gap-2 text-sm font-bold text-[#54278f] transition-colors hover:text-[#bd431f]"
                                >
                                    {secondaryButton.text}
                                    <ArrowRight
                                        size={16}
                                        className="text-[#bd431f] transition-transform group-hover:translate-x-1"
                                    />
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Right Hero Visual */}
                    <div className="relative mx-auto w-full max-w-135 lg:ml-auto">

                        {/* Hero Image */}
                        <div className="relative h-87.5 w-full sm:h-105">
                            {heroImageUrl && (
                                <Image
                                    src={heroImageUrl}
                                    alt={imageAlt || ''}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 540px"
                                    className="object-contain object-bottom-right"
                                />
                            )}
                        </div>

                        {/* Floating Pre-Call Card */}
                        {preCallCard && (
                            <div className="absolute bottom-5 left-0 z-10 w-42.5 rounded-lg bg-white shadow-[0_8px_28px_rgba(30,20,50,0.16)] sm:bottom-7 sm:w-47.5">

                                <div className="px-3 py-3">
                                    <h3 className="border-b border-gray-100 pb-2 text-[10px] font-bold text-[#54278f]">
                                        {preCallCard.title}
                                    </h3>

                                    <dl className="mt-2 space-y-2">
                                        {preCallCard.items?.map((item, index) => (
                                            <div key={index}>
                                                <dt className="text-[8px] font-bold uppercase tracking-wide text-[#54278f]">
                                                    {item.label}
                                                </dt>

                                                <dd className="mt-0.5 text-[9px] leading-[1.4] text-gray-700">
                                                    {item.description}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>

                                {/* Grounding Sources */}
                                <div className="rounded-b-lg bg-[#fbf3df] px-3 py-2">
                                    <p className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wide text-[#956000]">
                                        <Layers size={10} />
                                        {preCallCard.groundingLabel}
                                    </p>

                                    <p className="mt-1 text-[8px] leading-[1.4] text-gray-800">
                                        {preCallCard.groundingSources}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Industries Strip */}
                {industries?.items?.length > 0 && (
                    <div className="mt-12 border-t border-[#d8cce4] pt-7 lg:mt-10">
                        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4 text-center">
                            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                {industries.label}
                            </span>

                            {industries.items.map((industry, index) => (
                                <div key={index} className="flex items-center gap-5">
                                    <span className="hidden h-4 w-px bg-[#d8cce4] sm:block" />

                                    <span className="text-sm font-bold text-[#54278f]">
                                        {industry}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </section>
    );
}

export default HeroSection;