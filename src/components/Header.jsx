'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { memo, useCallback, useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const PLATFORM = {
    intro: 'Commercial AI turning company intelligence into everyday execution.',
    cta: { label: 'Platform overview', href: '/platform' },
    groups: [
        {
            title: 'Prepare',
            items: [
                ['Pre-Call Plan', '/prepare/pre-call-plan', 'Plan the next meeting'],
                ['Conversational Learning', '/prepare/conversational-learning', 'Learn what matters'],
                ['Field Intelligence', '/prepare/field-intelligence', 'Research accounts and stakeholders'],
                ['Analyst', '/prepare/analyst', 'Make sense of complex data'],
            ],
        },
        {
            title: 'Practice',
        items: [['Role Play & Coaching', '/practice/role-play-coaching', 'Rehearse with instant feedback']],
        },
        {
            title: 'Perform',
            items: [
                ['Private Chat & Prompt Library', '/perform/private-chat-prompt-library', 'Get company-grounded answers'],
                ['Customer Communications', '/perform/customer-communications', 'Draft outreach and follow-up'],
            ],
        },
        {
            title: 'Enable',
            tone: 'light',
            items: [['Content Creator', '/enable/content-creator', 'Draft approved content']],
        },
    ],
    foot: { text: 'Powered by Company Intelligence', label: 'Company Intelligence System', href: '/platform/company-intelligence-system' },
};

const SOLUTIONS = {
    intro: 'Start with the commercial priority, then put company intelligence to work.',
    // Solutions has no overview page: the button goes to the homepage priorities section
    cta: { label: 'Solutions overview', href: '/#priorities' },
    priorities: [
        ['Scale Proven Practices', '/solutions/scale-proven-practices', 'Make what works repeatable'],
        ['Ramp New Hires Faster', '/solutions/ramp-new-hires-faster', 'Reach readiness sooner'],
        ['Maximize Launch Impact', '/solutions/maximize-launch-impact', 'Turn launches into field action'],
        ['Sharpen Customer Conversations', '/solutions/sharpen-customer-conversations', 'Prepare and follow through better'],
        ['Free Up Selling Time', '/solutions/free-up-selling-time', 'Cut repetitive work'],
        ['Expand Commercial Capacity', '/solutions/expand-commercial-capacity', 'Do more without more headcount'],
    ],
    roles: [
        ['Sales Leaders', '/solutions/sales-leaders'],
        ['Marketing', '/solutions/marketing'],
        ['Enablement & Training', '/solutions/enablement-training'],
    ],
};

const SERVICES = {
    intro: 'Technology where it fits. Hands-on partnership where it matters.',
    cta: { label: 'Services overview', href: '#services-page' },
    items: [
        ['Platform Services', '#platform-services', 'Implement Conversia and continuously improve its adoption, performance, and value.'],
        ['AI Enablement Partner Services', '#ai-enablement-partner', 'Design, implement, and improve AI-enabled workflows using the technology of your choice.'],
        ['Commercialization Support', '#commercialization-support', 'Complete high-priority commercial projects with AI-accelerated execution guided by expert judgment.'],
    ],
};

const MEGA_TRIGGERS = [
    { id: 'platform', label: 'Platform' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'services', label: 'Services' },
];

const PLAIN_LINKS = [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Resources', href: '/resources' },
    { label: 'Blogs', href: '/resources#blogs' },
    { label: 'About', href: '/about' },
];

const LOGIN_URL = 'https://app.conversia-ai.io/auth/login';

/* ------------------------------------------------------------------ */
/* Shared class strings                                                */
/* ------------------------------------------------------------------ */

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-rust';

const navItem =
    'inline-flex items-center gap-1 border-b-2 px-0.5 py-2 text-sm font-semibold uppercase tracking-wide text-brand-purple ' +
    `transition-colors hover:text-brand-rust ${focusRing}`;

const btnBase =
    'inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2';

const btnSolid = `${btnBase} rounded-sm bg-brand-rust text-white hover:bg-brand-rust-dark focus-visible:outline-brand-rust`;

const btnOutlineInverse =
    `${btnBase} border border-white px-5 py-3 text-white hover:bg-white hover:text-brand-ink focus-visible:outline-white`;

/* ------------------------------------------------------------------ */
/* Mega menu building blocks                                           */
/* ------------------------------------------------------------------ */

const Arrow = () => (
    <span
        aria-hidden="true"
        className="ml-1.5 inline-block text-xs text-brand-coral transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none"
    >
        →
    </span>
);

const MegaTitle = ({ children, tone = 'coral' }) => (
    <h4
        className={`mb-5 text-xs font-bold uppercase tracking-widest ${tone === 'light' ? 'text-white/80' : 'text-brand-coral'
            }`}
    >
        {children}
    </h4>
);

/** items: [label, href, description?] */
const MegaList = ({ items, className = 'space-y-5' }) => (
    <ul className={className}>
        {items.map(([label, href, desc]) => (
            <li key={href}>
                <a
                    href={href}
                    className="group/link inline-flex items-baseline font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <span className="group-hover/link:underline group-hover/link:underline-offset-4">{label}</span>
                    <Arrow />
                </a>
                {desc && <p className="mt-1 max-w-[34ch] text-sm leading-snug text-white/65">{desc}</p>}
            </li>
        ))}
    </ul>
);

const MegaIntro = ({ eyebrow, text, cta }) => (
    <div>
        <div className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-coral">{eyebrow}</div>
        <p className="mb-6 text-[15px] leading-7 text-white">{text}</p>
        {cta && (
            <a className={btnOutlineInverse} href={cta.href}>
                {cta.label}
            </a>
        )}
    </div>
);

/* Layout shared by all three menus: fixed intro column + content */
const MegaLayout = ({ intro, children }) => (
    <div className="grid grid-cols-[13.5rem_1fr] gap-x-14">
        {intro}
        <div>{children}</div>
    </div>
);

function PlatformMenu() {
    return (
        <>
            <MegaLayout intro={<MegaIntro eyebrow="Platform" text={PLATFORM.intro} cta={PLATFORM.cta} />}>
                <div className="grid grid-cols-[1.35fr_1fr_1.35fr_0.9fr] gap-x-10">
                    {PLATFORM.groups.map((g) => (
                        <div key={g.title}>
                            <MegaTitle tone={g.tone}>{g.title}</MegaTitle>
                            <MegaList items={g.items} />
                        </div>
                    ))}
                </div>
            </MegaLayout>
            <p className="mt-10 border-t border-white/15 pt-5 text-sm text-white/65">
                {PLATFORM.foot.text} ·{' '}
                <a
                    href={PLATFORM.foot.href}
                    className="group/link font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <span className="group-hover/link:underline group-hover/link:underline-offset-4">
                        {PLATFORM.foot.label}
                    </span>
                    <Arrow />
                </a>
            </p>
        </>
    );
}

function SolutionsMenu() {
    return (
        <MegaLayout intro={<MegaIntro eyebrow="Solutions" text={SOLUTIONS.intro} cta={SOLUTIONS.cta} />}>
            <div className="grid grid-cols-[2fr_1fr] gap-x-10">
                <div>
                    <MegaTitle>By commercial priority</MegaTitle>
                    {/* grid-flow-col fills down each column first, matching the design */}
                    <MegaList
                        items={SOLUTIONS.priorities}
                        className="grid grid-flow-col grid-rows-3 gap-x-10 gap-y-5"
                    />
                </div>
                <div>
                    <MegaTitle>By role</MegaTitle>
                    <MegaList items={SOLUTIONS.roles} />
                </div>
            </div>
        </MegaLayout>
    );
}

function ServicesMenu() {
    return (
        <MegaLayout intro={<MegaIntro eyebrow="Services" text={SERVICES.intro} cta={SERVICES.cta} />}>
            <MegaTitle tone="light">Ways to engage</MegaTitle>
            <MegaList items={SERVICES.items} />
        </MegaLayout>
    );
}

const MEGA_CONTENT = {
    platform: PlatformMenu,
    solutions: SolutionsMenu,
    services: ServicesMenu,
};

/**
 * One panel for all three menus. Switching between menus swaps the content
 * without unmounting the panel, so there is no flicker and the open animation
 * only plays when the panel first appears.
 */
const MegaPanel = memo(function MegaPanel({ active, onNavigate }) {
    const Content = MEGA_CONTENT[active];
    const label = MEGA_TRIGGERS.find((t) => t.id === active)?.label;

    return (
        <div
            id="mega"
            role="region"
            aria-label={`${label} menu`}
            onClick={(e) => e.target.closest('a') && onNavigate()}
            className="animate-mega-in absolute inset-x-0 top-full hidden max-h-[calc(100vh-4.375rem)] overflow-y-auto border-t border-white/10 bg-brand-ink text-white shadow-2xl motion-reduce:animate-none lg:block"
        >
            <div className="mx-auto max-w-300 px-6 pt-9 pb-10 bg-brand-ink">
                <Content />
            </div>
        </div>
    );
});

const Logo = memo(function Logo() {
    return (
        <Link className="flex items-center gap-2" href="/" aria-label="Conversia AI home">
            <Image src="/conversia-logo.png" width={266} height={64} alt="" priority className="h-auto w-[148px]" />
        </Link>
    );
});

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

export default function Header({ ctaHref = '/contact?intent=demo&source=header&section=header', isScrolled = false }) {
    const [openMega, setOpenMega] = useState(null); // 'platform' | 'solutions' | 'services' | null
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const headerRef = useRef(null);

    const closeAll = useCallback(() => {
        setOpenMega(null);
        setIsDrawerOpen(false);
    }, []);

    const toggleMega = useCallback((id) => {
        setOpenMega((prev) => (prev === id ? null : id));
    }, []);

    /* Close on outside pointer-down or Escape (listeners only while open). */
    useEffect(() => {
        if (!openMega && !isDrawerOpen) return;

        const onPointerDown = (e) => {
            if (headerRef.current && !headerRef.current.contains(e.target)) closeAll();
        };
        const onKeyDown = (e) => {
            if (e.key !== 'Escape') return;
            const trigger = openMega ? document.getElementById(`${openMega}Btn`) : document.getElementById('menuBtn');
            closeAll();
            trigger?.focus();
        };

        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [openMega, isDrawerOpen, closeAll]);

    /* Lock page scroll while the mobile drawer is open. */
    useEffect(() => {
        document.body.style.overflow = isDrawerOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isDrawerOpen]);

    /* Reset menus when the viewport crosses the desktop breakpoint. */
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)');
        mq.addEventListener('change', closeAll);
        return () => mq.removeEventListener('change', closeAll);
    }, [closeAll]);

    return (
        <header
            ref={headerRef}
            id="hdr"
            className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-shadow ${isScrolled ? 'shadow-md' : ''
                }`}
        >
            <div className="mx-auto flex h-17.5 max-w-300 items-center justify-between gap-6 px-6">
                <Logo />

                {/* Desktop navigation */}
                <nav className="hidden flex-1 items-center gap-6 lg:flex" aria-label="Primary">
                    {MEGA_TRIGGERS.map(({ id, label }) => {
                        const isOpen = openMega === id;
                        return (
                            <button
                                key={id}
                                id={`${id}Btn`}
                                type="button"
                                className={`${navItem} ${isOpen ? 'border-brand-purple' : 'border-transparent'}`}
                                aria-expanded={isOpen}
                                aria-controls="mega"
                                onClick={() => toggleMega(id)}
                            >
                                {label}
                                <ChevronDown
                                    aria-hidden="true"
                                    className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                />
                            </button>
                        );
                    })}
                    {PLAIN_LINKS.map(({ label, href }) => (
                        <a key={href} href={href} className={`${navItem} border-transparent`}>
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    <a
                        href={LOGIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`rounded px-1 text-sm font-semibold text-zinc-700 hover:text-brand-rust ${focusRing}`}
                    >
                        Login
                    </a>
                    <a id="hdrCta" href={ctaHref} className={`${btnSolid} hidden sm:inline-flex`}>
                        Request a Demo
                    </a>
                    <button
                        id="menuBtn"
                        type="button"
                        className="rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-brand-purple lg:hidden"
                        aria-expanded={isDrawerOpen}
                        aria-controls="drawer"
                        onClick={() => setIsDrawerOpen((v) => !v)}
                    >
                        {isDrawerOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </div>

            {/* Desktop mega menu (single panel) */}
            {openMega && <MegaPanel active={openMega} onNavigate={closeAll} />}

            {/* Mobile drawer */}
            {isDrawerOpen && (
                <div
                    id="drawer"
                    onClick={(e) => e.target.closest('a') && closeAll()}
                    className="fixed inset-x-0 top-17.5 bottom-0 overflow-y-auto bg-white px-6 pb-10 lg:hidden"
                >
                    <nav aria-label="Mobile" className="flex flex-col py-4">
                        <DrawerSection title="Platform" href="/platform" items={PLATFORM.groups.flatMap((g) => g.items)} />
                        <DrawerSection
                            title="Solutions"
                            href={SOLUTIONS.cta.href}
                            items={[...SOLUTIONS.priorities, ...SOLUTIONS.roles]}
                        />
                        <DrawerSection title="Services" href="#services-page" items={SERVICES.items} />
                        {PLAIN_LINKS.map(({ label, href }) => (
                            <a key={href} href={href} className="border-b border-slate-100 py-3 font-semibold text-brand-coral">
                                {label}
                            </a>
                        ))}
                        <a
                            href={LOGIN_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-b border-slate-100 py-3 font-semibold text-brand-purple"
                        >
                            Login
                        </a>
                        <a href={ctaHref} className={`${btnSolid} mt-6`}>
                            Request a Demo
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}

const DrawerSection = ({ title, href, items }) => (
    <div className="border-b border-slate-100 py-3">
        <Link href={href} className="block py-1 font-bold text-brand-purple">
            {title}
        </Link>
        <ul className="mt-1 space-y-1 pl-4">
            {items.map(([label, itemHref]) => (
                <li key={itemHref}>
                    <Link href={itemHref} className="block py-1 text-sm text-slate-700 hover:text-brand-rust">
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);
