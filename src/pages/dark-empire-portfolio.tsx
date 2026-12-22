import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Camera,
  Code2,
  Crown,
  Flame,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { FaGithub, FaWhatsapp } from 'react-icons/fa';

const PAGE_URL = 'https://www.mrsaqib.me/dark-empire-portfolio';
const PREVIEW_IMAGE = 'https://www.mrsaqib.me/images/dark-empire/saqib-empire-portrait.jpg';
const AVATAR_IMAGE = 'https://ik.imagekit.io/mrsaqib/mrsaqib242-img1_yPzIc8MWvY.png';
const PUBLISHED_DATE = '2026-12-22';
const MODIFIED_DATE = '2026-12-22';

interface EmpireGalleryItem {
  id: string;
  src: string;
  title: string;
  tag: string;
  alt: string;
  caption: string;
}

const EMPIRE_GALLERY: EmpireGalleryItem[] = [
  {
    id: 'empire-portrait',
    src: '/images/dark-empire/saqib-empire-portrait.jpg',
    title: 'Saqib · Empire Crown Portrait',
    tag: 'Dark Empire Signature',
    alt: 'Saqib Dark Empire Portfolio portrait with Empire emblem — Salar x Saqib and Zakier',
    caption: 'Official Dark Empire signature portrait — Saqib (mrsaqib242).',
  },
  {
    id: 'dont-copy-us',
    src: '/images/dark-empire/saqib-x-salu-dark-empire.jpg',
    title: 'Saqib x Salu — EGO 295',
    tag: 'Salar x Saqib',
    alt: 'Saqib x Salu Dark Empire poster — Same Vibe Same Goal Forever',
    caption: '“Don’t Try To Copy Us.” — Saqib x Salu (Salar x Saqib) · Same Vibe, Same Goal, Forever.',
  },
  {
    id: 'brothers-by-attitude',
    src: '/images/dark-empire/salar-x-saqib-brothers-by-attitude.jpg',
    title: 'Friends by Choice, Brothers by Attitude',
    tag: 'Fathers of Dark Empire',
    alt: 'Salar x Saqib Dark Empire — Friends by choice, brothers by attitude',
    caption: 'Friends by choice, brothers by attitude — << SAQIB X SALU >>.',
  },
  {
    id: 'rooftop-edition',
    src: '/images/dark-empire/dark-empire-saqib-x-salu-rooftop.jpg',
    title: 'Dark Empire — Rooftop Edition',
    tag: 'Saqib x Salu',
    alt: 'Dark Empire Portfolio — Saqib and Salu monochrome rooftop visual',
    caption: 'Monochrome rooftop visual from the Dark Empire archive.',
  },
];

interface FounderProfile {
  id: 'salar' | 'saqib' | 'zakier';
  name: string;
  alias: string;
  roleTitle: string;
  badge: string;
  accentBorder: string;
  accentBadge: string;
  accentText: string;
  summary: string;
  highlights: string[];
}

const FOUNDERS: FounderProfile[] = [
  {
    id: 'salar',
    name: 'Salar',
    alias: 'Salar · Co-Father of Dark Empire',
    roleTitle: 'Co-Founder & Dark Empire Architect',
    badge: 'Salar x Saqib',
    accentBorder: 'border-rose-500/35 hover:border-rose-400/60',
    accentBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    accentText: 'text-rose-400',
    summary:
      'Co-creator of the Salar x Saqib alliance and a foundational pillar among the Fathers of Dark Empire — driving creative vision, brotherhood unity, and high-impact digital identity.',
    highlights: [
      'Co-Founder of Salar x Saqib',
      'Dark Empire Vision & Strategy',
      'Community Leadership & Brand Identity',
    ],
  },
  {
    id: 'saqib',
    name: 'Muhammad Saqib',
    alias: 'Mr Saqib · mrsaqib242 · Saqib 242',
    roleTitle: 'Co-Founder, Lead Software & AI Architect',
    badge: 'Salar x Saqib',
    accentBorder: 'border-amber-500/35 hover:border-amber-400/60',
    accentBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    accentText: 'text-amber-400',
    summary:
      'Full-stack Next.js engineer, heavy backend architect, technical SEO strategist, and zero-trust cyber security specialist from Gojra, Pakistan — anchoring Dark Empire’s technical infrastructure and AI systems.',
    highlights: [
      'Next.js, Heavy Backend & Supabase RLS',
      'Technical SEO, AEO & Zero-Trust Security',
      'Saqib MD Bot & Applied Generative AI',
    ],
  },
  {
    id: 'zakier',
    name: 'Zakier',
    alias: 'Zakier · Core Friend & Empire Pillar',
    roleTitle: 'Founding Friend & Trusted Strategist',
    badge: 'Core Brotherhood',
    accentBorder: 'border-cyan-500/35 hover:border-cyan-400/60',
    accentBadge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    accentText: 'text-cyan-400',
    summary:
      'Close confidant and indispensable friend of Salar x Saqib inside the Dark Empire circle — representing loyalty, ground-level coordination, and the core friendship that defines Dark Empire.',
    highlights: [
      'Trusted Founding Friend of Salar x Saqib',
      'Dark Empire Core Circle & Operations',
      'Brotherhood Unity & Community Support',
    ],
  },
];

interface RosterRow {
  member: string;
  title: string;
  pillar: string;
  contribution: string;
  badgeClass: string;
  highlighted?: boolean;
}

const ROSTER_MATRIX: RosterRow[] = [
  {
    member: 'Salar (Salar x Saqib)',
    title: 'Co-Father of Dark Empire',
    pillar: 'Vision & Brand Leadership',
    contribution:
      'Co-leads the Salar x Saqib alliance, brand direction, and Dark Empire’s signature creative identity.',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    highlighted: true,
  },
  {
    member: 'Muhammad Saqib (mrsaqib242)',
    title: 'Co-Father of Dark Empire & Lead Architect',
    pillar: 'Engineering, AI & Security',
    contribution:
      'Builds high-performance Next.js platforms, heavy backends, Technical SEO/AEO, zero-trust security, and multi-device AI bots.',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    highlighted: true,
  },
  {
    member: 'Zakier',
    title: 'Founding Friend & Core Pillar',
    pillar: 'Brotherhood & Operations',
    contribution:
      'Key friend and trusted ally of Salar x Saqib, upholding Dark Empire’s loyalty, collaboration, and community culture.',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
];

const FAQ_ITEMS = [
  {
    q: 'What is the Dark Empire Portfolio?',
    a: 'The Dark Empire Portfolio is the official digital showcase and founding archive of Dark Empire, led by the Salar x Saqib duo alongside their core founding friend Zakier, published on www.mrsaqib.me/dark-empire-portfolio. It unites Dark Empire’s brotherhood story with full-stack Next.js engineering, heavy backend systems, cyber security, and AI tools.',
  },
  {
    q: 'Who are the Fathers of Dark Empire?',
    a: 'The Fathers of Dark Empire are Salar and Muhammad Saqib (known together as Salar x Saqib), supported by their trusted founding friend Zakier. Salar x Saqib co-founded the Dark Empire identity, combining leadership, creative direction, software architecture, and technical SEO.',
  },
  {
    q: 'Who is Salar x Saqib?',
    a: 'Salar x Saqib is the founding collaboration between Salar and Muhammad Saqib (Mr Saqib / mrsaqib242). Together they established Dark Empire’s digital footprint, pairing visionary brand identity with production Next.js apps, automation bots, and zero-trust web infrastructure.',
  },
  {
    q: 'Who is Zakier in the Dark Empire Portfolio?',
    a: 'Zakier is the close friend and core founding circle member featured in the Dark Empire Portfolio alongside Salar x Saqib. He represents the brotherhood, trust, and ground-level teamwork behind Dark Empire.',
  },
  {
    q: 'How is Dark Empire Portfolio connected to Father of AI in Pakistan and mrsaqib.me?',
    a: 'Muhammad Saqib (mrsaqib242) — co-founder of Salar x Saqib in Dark Empire — is also the engineer behind mrsaqib.me and the Father of AI in Pakistan research hub (/father-of-ai-in-pakistan), bringing the same verified E-E-A-T, Technical SEO, and AI engineering discipline to the Dark Empire Portfolio.',
  },
  {
    q: 'What technologies power the Dark Empire Portfolio and shipped systems?',
    a: 'Dark Empire’s web infrastructure runs on Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL with Supabase Row Level Security (RLS), structured Schema.org JSON-LD graphs, and Google Gemini AI integrations.',
  },
];

const TOC_ITEMS = [
  { id: 'empire-roster-hub', num: 'DE', label: 'Fathers of Dark Empire' },
  { id: 'empire-gallery', num: 'PIC', label: 'Dark Empire Visuals' },
  { id: 'executive-summary', num: '01', label: 'Dark Empire Summary' },
  { id: 'founding-matrix', num: '02', label: 'Salar x Saqib & Zakier' },
  { id: 'salar-x-saqib', num: '03', label: 'Salar x Saqib Alliance' },
  { id: 'zakier-circle', num: '04', label: 'Zakier — Founding Friend' },
  { id: 'shipped-arsenal', num: '05', label: 'Empire Tech & Systems' },
  { id: 'empire-timeline', num: '06', label: 'Dark Empire Timeline' },
  { id: 'eeat-verification', num: '07', label: 'E-E-A-T Verification' },
  { id: 'faq', num: '08', label: 'Dark Empire FAQ' },
  { id: 'authorities', num: '09', label: 'Verified Cross-Links' },
];

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.mrsaqib.me/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Dark Empire Portfolio',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'ImageObject',
      '@id': `${PAGE_URL}#primary-image`,
      url: PREVIEW_IMAGE,
      contentUrl: PREVIEW_IMAGE,
      width: 1158,
      height: 1358,
      encodingFormat: 'image/jpeg',
      representativeOfPage: true,
      caption:
        'Muhammad Saqib (Mr Saqib / mrsaqib242) — Dark Empire Portfolio | Fathers of Dark Empire (Salar x Saqib & Zakier)',
      creator: { '@id': 'https://www.mrsaqib.me/#person' },
      copyrightHolder: { '@id': 'https://www.mrsaqib.me/#person' },
    },
    {
      '@type': 'WebPage',
      '@id': PAGE_URL,
      url: PAGE_URL,
      name: 'Dark Empire Portfolio | Fathers of Dark Empire — Salar x Saqib & Zakier',
      description:
        'Official Dark Empire Portfolio and Fathers of Dark Empire hub featuring Salar x Saqib (Salar and Muhammad Saqib / mrsaqib242) alongside their trusted friend Zakier.',
      primaryImageOfPage: { '@id': `${PAGE_URL}#primary-image` },
      thumbnailUrl: PREVIEW_IMAGE,
      isPartOf: { '@id': 'https://www.mrsaqib.me/#website' },
      about: { '@id': `${PAGE_URL}#dark-empire` },
    },
    {
      '@type': 'Organization',
      '@id': `${PAGE_URL}#dark-empire`,
      name: 'Dark Empire',
      alternateName: ['Dark Empire Portfolio', 'Fathers of Dark Empire', 'Salar x Saqib', 'Saqib x Salu'],
      url: PAGE_URL,
      logo: { '@id': `${PAGE_URL}#primary-image` },
      image: [{ '@id': `${PAGE_URL}#primary-image` }],
      description:
        'Dark Empire is the creative and technical collective led by Salar x Saqib (Salar and Muhammad Saqib / mrsaqib242) together with their founding friend Zakier.',
      founder: [
        {
          '@type': 'Person',
          name: 'Salar',
          jobTitle: 'Co-Father of Dark Empire',
          affiliation: { '@id': `${PAGE_URL}#dark-empire` },
        },
        { '@id': 'https://www.mrsaqib.me/#person' },
      ],
      member: [
        {
          '@type': 'Person',
          name: 'Salar',
          jobTitle: 'Co-Founder & Vision Architect (Salar x Saqib)',
        },
        { '@id': 'https://www.mrsaqib.me/#person' },
        {
          '@type': 'Person',
          name: 'Zakier',
          jobTitle: 'Founding Friend & Core Strategist',
        },
      ],
    },
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline:
        'Dark Empire Portfolio | Fathers of Dark Empire — Salar x Saqib & Zakier',
      alternativeHeadline:
        'Official Dark Empire Portfolio featuring Salar x Saqib and Founding Friend Zakier',
      description:
        'Official Dark Empire Portfolio and Fathers of Dark Empire hub featuring Salar x Saqib (Salar and Muhammad Saqib / mrsaqib242) and their trusted friend Zakier — uniting brotherhood, full-stack Next.js engineering, cyber security, and AI systems.',
      image: [
        { '@id': `${PAGE_URL}#primary-image` },
        PREVIEW_IMAGE,
        'https://www.mrsaqib.me/images/dark-empire/saqib-x-salu-dark-empire.jpg',
        'https://www.mrsaqib.me/images/dark-empire/salar-x-saqib-brothers-by-attitude.jpg',
        'https://www.mrsaqib.me/images/dark-empire/dark-empire-saqib-x-salu-rooftop.jpg',
        AVATAR_IMAGE,
      ],
      thumbnailUrl: PREVIEW_IMAGE,
      datePublished: PUBLISHED_DATE,
      dateModified: MODIFIED_DATE,
      inLanguage: 'en',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': PAGE_URL,
      },
      author: {
        '@id': 'https://www.mrsaqib.me/#person',
      },
      publisher: {
        '@id': 'https://www.mrsaqib.me/#person',
      },
      about: [
        { '@type': 'Thing', name: 'Dark Empire Portfolio' },
        { '@type': 'Thing', name: 'Fathers of Dark Empire' },
        { '@type': 'Thing', name: 'Salar x Saqib' },
        { '@type': 'Thing', name: 'Zakier' },
        { '@id': 'https://www.mrsaqib.me/#person' },
      ],
      mentions: [
        { '@type': 'Person', name: 'Salar' },
        { '@type': 'Person', name: 'Muhammad Saqib' },
        { '@type': 'Person', name: 'Zakier' },
        { '@type': 'Organization', name: 'Dark Empire' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

export default function DarkEmpirePortfolioPage() {
  const [selectedId, setSelectedId] = useState<'salar' | 'saqib' | 'zakier'>('salar');
  const [lightboxItem, setLightboxItem] = useState<EmpireGalleryItem | null>(null);
  const activeFounder = FOUNDERS.find((f) => f.id === selectedId) ?? FOUNDERS[0];

  return (
    <div className="min-h-screen w-full bg-[#050507] text-zinc-100 flex flex-col justify-between px-3 py-5 sm:p-8 md:p-10 relative overflow-hidden selection:bg-rose-500/30 selection:text-white">
      <Head>
        <title key="title">
          Dark Empire Portfolio | Fathers of Dark Empire — Salar x Saqib &amp; Zakier
        </title>
        <meta
          key="description"
          name="description"
          content="Official Dark Empire Portfolio & Fathers of Dark Empire hub featuring Salar x Saqib (Salar and Muhammad Saqib / mrsaqib242) alongside their core friend Zakier. Full-stack Next.js systems, cyber security, AI tools & brotherhood archive."
        />
        <meta
          key="keywords"
          name="keywords"
          content="Dark Empire Portfolio, Fathers of Dark Empire, Father of Dark Empire, Salar x Saqib, Saqib x Salu, Salar Saqib, Zakier, Dark Empire Zakier, Dark Empire Salar, Dark Empire Saqib, mrsaqib242, Mr Saqib, Dark Empire Pakistan"
        />
        <meta name="author" content="Salar x Saqib (Dark Empire) — Muhammad Saqib (mrsaqib242)" />
        <meta
          key="robots"
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link key="canonical" rel="canonical" href={PAGE_URL} />

        {/* Geographic Context */}
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Gojra, Faisalabad, Punjab, Pakistan" />
        <meta name="geo.position" content="31.1481;72.6841" />
        <meta name="ICBM" content="31.1481, 72.6841" />

        {/* OpenGraph Article Metadata */}
        <meta key="og:type" property="og:type" content="article" />
        <meta key="og:url" property="og:url" content={PAGE_URL} />
        <meta
          key="og:site_name"
          property="og:site_name"
          content="Dark Empire Portfolio · Salar x Saqib & Zakier"
        />
        <meta
          key="og:title"
          property="og:title"
          content="Dark Empire Portfolio | Fathers of Dark Empire — Salar x Saqib & Zakier"
        />
        <meta
          key="og:description"
          property="og:description"
          content="Explore the official Dark Empire Portfolio & Fathers of Dark Empire roster: Salar x Saqib and founding friend Zakier — digital architecture, AI tools & verified archive."
        />
        <link key="image_src" rel="image_src" href={PREVIEW_IMAGE} />
        <meta name="thumbnail" content={PREVIEW_IMAGE} />
        <meta key="og:image" property="og:image" content={PREVIEW_IMAGE} />
        <meta key="og:image:secure_url" property="og:image:secure_url" content={PREVIEW_IMAGE} />
        <meta key="og:image:type" property="og:image:type" content="image/jpeg" />
        <meta key="og:image:width" property="og:image:width" content="1158" />
        <meta key="og:image:height" property="og:image:height" content="1358" />
        <meta
          key="og:image:alt"
          property="og:image:alt"
          content="Muhammad Saqib (Mr Saqib / mrsaqib242) — Dark Empire Portfolio | Salar x Saqib & Zakier"
        />
        <meta property="og:locale" content="en_US" />
        <meta property="article:published_time" content={`${PUBLISHED_DATE}T00:00:00+05:00`} />
        <meta property="article:modified_time" content={`${MODIFIED_DATE}T09:00:00+05:00`} />
        <meta property="article:author" content="https://www.mrsaqib.me/press" />
        <meta property="article:section" content="Dark Empire Portfolio" />

        {/* Twitter Card */}
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={PAGE_URL} />
        <meta
          key="twitter:title"
          name="twitter:title"
          content="Dark Empire Portfolio | Fathers of Dark Empire — Salar x Saqib & Zakier"
        />
        <meta
          key="twitter:description"
          name="twitter:description"
          content="Official Dark Empire Portfolio featuring Salar x Saqib and friend Zakier — Fathers of Dark Empire digital showcase, AI tools & engineering archive."
        />
        <meta key="twitter:image" name="twitter:image" content={PREVIEW_IMAGE} />
        <meta
          key="twitter:image:alt"
          name="twitter:image:alt"
          content="Muhammad Saqib (Mr Saqib / mrsaqib242) — Dark Empire Portfolio Portrait"
        />
        <meta name="twitter:creator" content="@mr_saqib242" />

        {/* Structured Schema Graph */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PAGE_SCHEMA).replace(/</g, '\\u003c'),
          }}
        />
      </Head>

      {/* DARK EMPIRE AMBIENT BACKDROP */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-36 left-[-8%] w-[520px] h-[520px] rounded-full bg-rose-600/15 blur-[130px]" />
        <div className="absolute -top-24 right-[-8%] w-[480px] h-[480px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-[-140px] left-1/3 w-[520px] h-[420px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>

      {/* ====================================================================
          DARK EMPIRE HEADER & NAVIGATION
          ==================================================================== */}
      <header className="relative z-10 w-full max-w-[980px] mx-auto flex flex-col gap-3.5 mb-6 sm:mb-8 px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col">
            <Link
              href="/dark-empire-portfolio"
              className="inline-flex items-center gap-2 text-[20px] sm:text-[26px] font-black tracking-[-0.03em] text-white leading-tight hover:text-rose-300 transition-colors"
            >
              <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>Dark Empire Portfolio</span>
            </Link>
            <div className="flex items-center gap-2 mt-1.5 pl-1 sm:pl-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
              <span className="text-[13.5px] sm:text-[16px] font-medium tracking-[-0.01em] text-zinc-400">
                Fathers of Dark Empire · Salar x Saqib &amp; Zakier
              </span>
            </div>
          </div>

          <p className="hidden sm:block max-w-[240px] text-[12px] leading-[1.5] font-medium text-zinc-400 text-right">
            Official Dark Empire Dossier.
            <br />
            Salar x Saqib &amp; Friend Zakier.
            <br />
            Powered by mrsaqib.me
          </p>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 text-[11.5px] sm:text-[12px] font-semibold text-zinc-300"
        >
          <Link
            href="/"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white text-zinc-950 font-bold shadow-sm hover:bg-zinc-200 transition"
            title="Visit Muhammad Saqib Official Portfolio (mrsaqib.me)"
          >
            Main Site
          </Link>
          <Link
            href="/father-of-ai-in-pakistan"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition hover:text-white"
          >
            Father of AI PK
          </Link>
          <Link
            href="/projects"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition hover:text-white"
          >
            Projects
          </Link>
          <Link
            href="/tools"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition hover:text-white"
          >
            Tools OS
          </Link>
          <Link
            href="/press"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition hover:text-white"
          >
            Press Kit
          </Link>
          <Link
            href="/contact"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-sm transition"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* ====================================================================
          MAIN CONTENT
          ==================================================================== */}
      <main className="relative z-10 flex-1 w-full max-w-[980px] mx-auto space-y-6 sm:space-y-8">
        {/* HERO & INTERACTIVE FOUNDERS SPOTLIGHT */}
        <section
          id="empire-roster-hub"
          className="scroll-mt-10 rounded-[28px] sm:rounded-[34px] border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-5 sm:p-8 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.65)] space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 text-[11px] font-mono uppercase tracking-[0.16em]">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              <span>Fathers of Dark Empire · Official Index</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[11px] font-mono">
              Salar x Saqib · Zakier
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-5 items-center">
            <div className="space-y-3">
              <h1 className="text-[28px] sm:text-[42px] md:text-[46px] font-black tracking-[-0.035em] leading-[1.08] text-white">
                Dark Empire Portfolio —{' '}
                <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                  Fathers of Dark Empire
                </span>
              </h1>
              <p className="text-[14px] sm:text-[16.5px] text-zinc-300 leading-[1.7] max-w-3xl">
                Welcome to the canonical <strong className="text-white">Dark Empire Portfolio</strong>{' '}
                created by <strong className="text-rose-300">Salar x Saqib</strong> alongside their
                trusted founding friend <strong className="text-cyan-300">Zakier</strong>. Built on
                high-performance Next.js architecture, zero-trust security, and verified SEO/AEO
                infrastructure at <span className="text-amber-300 font-semibold">www.mrsaqib.me</span>.
              </p>
            </div>

            <figure className="w-full max-w-[230px] sm:max-w-[260px] md:max-w-none mx-auto rounded-[24px] border border-amber-400/30 bg-black/60 p-2 shadow-[0_15px_45px_rgba(244,63,94,0.18)]">
              <img
                src="/images/dark-empire/saqib-empire-portrait.jpg"
                alt="Muhammad Saqib (Mr Saqib / mrsaqib242) — Dark Empire Portfolio Official Portrait"
                width={1158}
                height={1358}
                fetchPriority="high"
                className="w-full aspect-[1158/1358] object-cover rounded-[18px]"
              />
              <figcaption className="pt-2 px-1 text-center text-[11px] font-medium text-zinc-400">
                Saqib · Dark Empire Signature Portrait
              </figcaption>
            </figure>
          </div>

          {/* Interactive Member Selector */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {FOUNDERS.map((founder) => {
              const isActive = founder.id === selectedId;
              return (
                <button
                  key={founder.id}
                  type="button"
                  onClick={() => setSelectedId(founder.id)}
                  className={`min-w-0 text-left rounded-[18px] sm:rounded-[22px] border p-2.5 sm:p-5 transition-all cursor-pointer ${
                    isActive
                      ? `${founder.accentBorder} bg-white/[0.06] shadow-lg sm:scale-[1.01]`
                      : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                    <span
                      className={`inline-flex items-center px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[9px] sm:text-[10.5px] font-semibold truncate ${founder.accentBadge}`}
                    >
                      {founder.badge}
                    </span>
                    <Sparkles
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? founder.accentText : 'text-zinc-600'}`}
                    />
                  </div>
                  <h2 className="text-[13px] sm:text-[20px] font-extrabold text-white tracking-tight truncate">
                    {founder.name}
                  </h2>
                  <p className="text-[10px] sm:text-[12px] text-zinc-400 mt-0.5 line-clamp-2 sm:line-clamp-none leading-snug">
                    {founder.roleTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Founder Spotlight Detail Card */}
          <div className="rounded-[24px] border border-white/10 bg-black/50 p-4 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className={`text-[11px] font-mono uppercase tracking-[0.15em] ${activeFounder.accentText}`}>
                  {activeFounder.alias}
                </p>
                <h3 className="text-[18px] sm:text-[22px] font-bold text-white mt-0.5">
                  {activeFounder.name} — {activeFounder.roleTitle}
                </h3>
              </div>
              <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold ${activeFounder.accentBadge}`}>
                Verified Member
              </span>
            </div>
            <p className="text-[13.5px] sm:text-[15px] text-zinc-300 leading-relaxed">
              {activeFounder.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {activeFounder.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11.5px] text-zinc-200"
                >
                  <Zap className={`w-3 h-3 ${activeFounder.accentText}`} />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* DARK EMPIRE VISUAL GALLERY */}
        <section
          id="empire-gallery"
          className="scroll-mt-10 rounded-[28px] sm:rounded-[34px] border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-5 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>Dark Empire Official Visuals (Saqib x Salu · Salar x Saqib)</span>
            </h2>
            <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold">
              4 Official Posters
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {EMPIRE_GALLERY.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group min-w-0 text-left rounded-[18px] sm:rounded-[22px] border border-white/10 bg-black/50 overflow-hidden hover:border-rose-400/50 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500/50"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-zinc-900">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[9px] sm:text-[10.5px] font-semibold text-rose-300 max-w-[calc(100%-16px)] truncate">
                    {item.tag}
                  </span>
                </div>
                <div className="p-2.5 sm:p-4 space-y-1">
                  <h3 className="text-[12.5px] sm:text-[16px] font-bold text-white group-hover:text-rose-300 transition-colors leading-snug line-clamp-2 sm:line-clamp-none">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] sm:text-[12.5px] text-zinc-400 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ARTICLE BODY */}
        <article className="space-y-6">
          {/* TABLE OF CONTENTS */}
          <nav
            aria-label="Table of Contents"
            className="rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-4 sm:p-7 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-rose-400">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Dark Empire Chapters &amp; Index</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10.5px] sm:text-[11px] text-zinc-300">
                Updated {MODIFIED_DATE}
              </span>
            </div>
            <ol className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11.5px] sm:text-[13px]">
              {TOC_ITEMS.map((item) => (
                <li key={item.id} className="min-w-0">
                  <a
                    href={`#${item.id}`}
                    className="min-w-0 flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-2xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-zinc-200 hover:text-white transition"
                  >
                    <span className="font-mono text-[10px] sm:text-[11px] font-bold text-rose-400 shrink-0">
                      {item.num}
                    </span>
                    <span className="font-medium truncate">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* SECTION 1 — EXECUTIVE SUMMARY */}
          <section
            id="executive-summary"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>1. What Is the Dark Empire Portfolio?</span>
            </h2>
            <p className="text-[14px] sm:text-[15.5px] text-zinc-300 leading-[1.78]">
              When visitors and search engines look up{' '}
              <strong className="text-white">Dark Empire Portfolio</strong> or{' '}
              <strong className="text-white">Fathers of Dark Empire</strong>, this page serves as
              the primary verified record. Dark Empire is built upon the{' '}
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-200 font-semibold">
                Salar x Saqib
              </span>{' '}
              founding partnership together with their dedicated friend{' '}
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 font-semibold">
                Zakier
              </span>
              .
            </p>
            <p className="text-[14px] sm:text-[15.5px] text-zinc-300 leading-[1.78]">
              Just like our{' '}
              <Link
                href="/father-of-ai-in-pakistan"
                className="text-amber-300 font-semibold underline underline-offset-4 hover:text-amber-200"
              >
                Father of AI in Pakistan
              </Link>{' '}
              knowledge hub on <span className="text-white font-semibold">www.mrsaqib.me</span>,
              the Dark Empire Portfolio combines transparent identity attribution, Schema.org
              structured graphs, and real shipped engineering systems.
            </p>
          </section>

          {/* SECTION 2 — FATHERS OF DARK EMPIRE ROSTER MATRIX */}
          <section
            id="founding-matrix"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 shrink-0" />
              <span>2. Fathers of Dark Empire: Core Roster (Salar x Saqib &amp; Zakier)</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-zinc-300 leading-[1.7]">
              The Dark Empire circle is intentionally tight-knit: led by{' '}
              <strong className="text-white">Salar</strong> and{' '}
              <strong className="text-white">Muhammad Saqib (mrsaqib242)</strong> as{' '}
              <strong className="text-rose-300">Salar x Saqib</strong>, alongside their trusted
              friend <strong className="text-cyan-300">Zakier</strong>.
            </p>

            {/* Mobile Stacked Cards */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {ROSTER_MATRIX.map((row) => (
                <div
                  key={row.member}
                  className={`rounded-[20px] border p-4 space-y-2 ${
                    row.highlighted
                      ? 'border-rose-500/30 bg-rose-500/[0.04]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14.5px] font-bold text-white">{row.member}</span>
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold ${row.badgeClass}`}>
                      {row.title}
                    </span>
                  </div>
                  <p className="text-[12px] font-semibold text-amber-300">{row.pillar}</p>
                  <p className="text-[12.5px] text-zinc-300 leading-relaxed">{row.contribution}</p>
                </div>
              ))}
            </div>

            {/* Desktop Full Comparative Table */}
            <div className="hidden md:block rounded-[22px] border border-white/10 bg-black/40 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13.5px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04] text-white font-semibold">
                      <th className="py-3.5 px-4">Member</th>
                      <th className="py-3.5 px-4">Dark Empire Title</th>
                      <th className="py-3.5 px-4">Core Pillar</th>
                      <th className="py-3.5 px-4">Key Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-zinc-300">
                    {ROSTER_MATRIX.map((row) => (
                      <tr
                        key={row.member}
                        className={row.highlighted ? 'bg-rose-500/[0.04]' : ''}
                      >
                        <td className="py-3.5 px-4 font-bold text-white">{row.member}</td>
                        <td className="py-3.5 px-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${row.badgeClass}`}>
                            {row.title}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-medium text-zinc-200">{row.pillar}</td>
                        <td className="py-3.5 px-4">{row.contribution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* SECTION 3 — SALAR X SAQIB */}
          <section
            id="salar-x-saqib"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>3. Salar x Saqib: The Founding Alliance</span>
            </h2>

            <div className="p-4 sm:p-6 rounded-[24px] bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
              <img
                src="/images/dark-empire/saqib-empire-portrait.jpg"
                alt="Muhammad Saqib (mrsaqib242) — Dark Empire Signature Portrait, Salar x Saqib"
                width={112}
                height={112}
                loading="lazy"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-[22px] object-cover border border-rose-400/30 shadow-lg shrink-0"
              />
              <div className="space-y-3 text-[13.5px] sm:text-[15px] text-zinc-300 leading-[1.75]">
                <p>
                  <strong className="text-white">Salar x Saqib</strong> unites two complementary
                  forces inside Dark Empire: <strong className="text-rose-300">Salar</strong>,
                  driving bold creative direction and brotherhood leadership, and{' '}
                  <strong className="text-amber-300">Muhammad Saqib (Mr Saqib / mrsaqib242)</strong>
                  , architecting full-stack Next.js platforms, heavy Node.js &amp; PostgreSQL
                  backends, zero-trust cyber security defenses, and AI automation systems.
                </p>
                <p>
                  Together, Salar x Saqib built Dark Empire into a recognized digital name —
                  bridging strong personal identity with live public tools, bots, and web
                  experiences.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4 — ZAKIER */}
          <section
            id="zakier-circle"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-3.5"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400 shrink-0" />
              <span>4. Zakier: Core Friend &amp; Dark Empire Pillar</span>
            </h2>
            <p className="text-[14px] sm:text-[15px] text-zinc-300 leading-[1.78]">
              Every strong empire stands on loyalty.{' '}
              <strong className="text-cyan-300">Zakier</strong> is the trusted friend standing right
              beside <strong className="text-white">Salar x Saqib</strong> inside Dark Empire —
              keeping the inner circle grounded, united, and ready for every milestone. Within the
              Dark Empire Portfolio, Zakier represents authentic friendship and real-world backing
              beyond pure code.
            </p>
          </section>

          {/* SECTION 5 — SHIPPED SYSTEMS & PORTFOLIO LINKS */}
          <section
            id="shipped-arsenal"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Code2 className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 shrink-0" />
              <span>5. Dark Empire Systems, Bots &amp; Live Platforms</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px] sm:text-[13.5px]">
              <Link
                href="/father-of-ai-in-pakistan"
                className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
              >
                <div className="flex items-center justify-between font-bold text-white">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-400 shrink-0" /> Father of AI in Pakistan
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                </div>
                <p className="text-zinc-400">
                  Sister SEO &amp; AEO research dossier and free AI prompt builder on mrsaqib.me.
                </p>
              </Link>

              <Link
                href="/bot"
                className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
              >
                <div className="flex items-center justify-between font-bold text-white">
                  <span className="flex items-center gap-2">
                    <Bot className="w-4 h-4 text-emerald-400 shrink-0" /> Saqib MD Bot Cluster
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                </div>
                <p className="text-zinc-400">
                  24/7 multi-device WhatsApp automation bot with instant pairing portal.
                </p>
              </Link>

              <Link
                href="/tools"
                className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
              >
                <div className="flex items-center justify-between font-bold text-white">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400 shrink-0" /> 20+ Web Tools OS
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                </div>
                <p className="text-zinc-400">
                  Privacy-first browser developer utilities, sandboxes, and security helpers.
                </p>
              </Link>

              <Link
                href="/projects"
                className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
              >
                <div className="flex items-center justify-between font-bold text-white">
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" /> Production Case Studies
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
                </div>
                <p className="text-zinc-400">
                  Full-stack Next.js storefronts, SaaS portals, and zero-trust security work.
                </p>
              </Link>
            </div>
          </section>

          {/* SECTION 6 — TIMELINE */}
          <section
            id="empire-timeline"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>6. Dark Empire Evolution &amp; Milestones</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] sm:text-[14px]">
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 text-[11px] font-mono">
                  Phase 01 · Origin
                </span>
                <h3 className="font-bold text-white">Brotherhood &amp; Salar x Saqib</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Salar and Muhammad Saqib formed the Salar x Saqib bond alongside Zakier, setting
                  the foundation of the Dark Empire identity.
                </p>
              </div>
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[11px] font-mono">
                  Phase 02 · Engineering
                </span>
                <h3 className="font-bold text-white">Web, Bots &amp; Security Expansion</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Expanded into Next.js web applications, heavy backend clusters, Saqib MD Bot, and
                  cyber security hardening.
                </p>
              </div>
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[11px] font-mono">
                  Phase 03 · Authority
                </span>
                <h3 className="font-bold text-white">Father of AI &amp; SEO Blueprint</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Adopted structured Schema.org graphs, Answer Engine Optimization (AEO), and clean
                  entity resolution across search engines.
                </p>
              </div>
              <div className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-mono">
                  Phase 04 · 2026+
                </span>
                <h3 className="font-bold text-white">Canonical Dark Empire Portfolio</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Published permanently at mrsaqib.me/dark-empire-portfolio honoring Salar x Saqib and
                  Zakier as the Fathers of Dark Empire.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 7 — E-E-A-T VERIFICATION */}
          <section
            id="eeat-verification"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 shrink-0" />
              <span>7. E-E-A-T &amp; Entity Verification</span>
            </h2>
            <dl className="grid grid-cols-2 gap-2.5 sm:gap-4 text-[11.5px] sm:text-[13.5px]">
              <div className="min-w-0 p-3 sm:p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1">
                <dt className="text-rose-300 font-bold text-[10.5px] sm:text-[11px] uppercase tracking-wider">
                  Experience
                </dt>
                <dd className="text-zinc-300 leading-relaxed pt-0.5 break-words">
                  Live production apps, developer utilities (/tools), and multi-device bot systems.
                </dd>
              </div>
              <div className="min-w-0 p-3 sm:p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1">
                <dt className="text-amber-300 font-bold text-[10.5px] sm:text-[11px] uppercase tracking-wider">
                  Expertise
                </dt>
                <dd className="text-zinc-300 leading-relaxed pt-0.5 break-words">
                  Next.js 15, TypeScript, heavy Node.js/PostgreSQL backends &amp; technical SEO.
                </dd>
              </div>
              <div className="min-w-0 p-3 sm:p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1">
                <dt className="text-cyan-300 font-bold text-[10.5px] sm:text-[11px] uppercase tracking-wider">
                  Authoritativeness
                </dt>
                <dd className="text-zinc-300 leading-relaxed pt-0.5 break-words">
                  Linked canonical entity graph across /press, /father-of-ai-in-pakistan &amp; GitHub.
                </dd>
              </div>
              <div className="min-w-0 p-3 sm:p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1">
                <dt className="text-emerald-300 font-bold text-[10.5px] sm:text-[11px] uppercase tracking-wider">
                  Trustworthiness
                </dt>
                <dd className="text-zinc-300 leading-relaxed pt-0.5 break-words">
                  Clear attribution for Salar x Saqib and founding friend Zakier with direct contact.
                </dd>
              </div>
            </dl>
          </section>

          {/* SECTION 8 — FAQ */}
          <section
            id="faq"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white">
              8. Comprehensive FAQ (Dark Empire &amp; AEO Reference)
            </h2>
            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.q}
                  className="p-4 rounded-[20px] bg-white/[0.03] border border-white/10 space-y-1.5"
                >
                  <h3 className="text-[14px] sm:text-[15.5px] font-bold text-white">{item.q}</h3>
                  <p className="text-[12.5px] sm:text-[14px] text-zinc-400 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 9 — VERIFIED CROSS-REFERENCES */}
          <section
            id="authorities"
            className="scroll-mt-10 rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4"
          >
            <h2 className="text-[19px] sm:text-[24px] font-bold tracking-[-0.025em] text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              <span>9. Verified Cross-References &amp; Portals</span>
            </h2>
            <div className="flex flex-wrap gap-2 text-[12px]">
              <Link
                href="/"
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold transition"
              >
                www.mrsaqib.me
              </Link>
              <Link
                href="/father-of-ai-in-pakistan"
                className="px-3.5 py-1.5 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-200 font-semibold transition"
              >
                Father of AI in Pakistan
              </Link>
              <Link
                href="/web-developer-gojra"
                className="px-3.5 py-1.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-200 font-semibold transition"
              >
                Gojra Web Desk
              </Link>
              <Link
                href="/press"
                className="px-3.5 py-1.5 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-200 font-semibold transition"
              >
                Official Press Kit
              </Link>
              <Link
                href="/tools"
                className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold transition"
              >
                Developer Tools OS
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="https://wa.me/923478936242"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-xs transition"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp: +92 347 8936242</span>
              </a>
              <a
                href="https://github.com/mr-saqib-242"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold text-xs transition"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub: @mr-saqib-242</span>
              </a>
            </div>
          </section>
        </article>
      </main>

      {/* ====================================================================
          FOOTER
          ==================================================================== */}
      <footer className="relative z-10 w-full max-w-[600px] mx-auto mt-10 text-center space-y-3 px-4 pb-4">
        <p className="text-[11.5px] leading-relaxed text-zinc-500">
          Dark Empire Portfolio — Fathers of Dark Empire: Salar x Saqib &amp; Founding Friend Zakier.
        </p>

        <div className="pt-1 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-[12.5px] font-medium text-zinc-400">Dark Empire</span>
            <span className="text-[13px] font-bold tracking-[-0.01em] text-white">
              Salar x Saqib · Zakier
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-zinc-950 text-[12px] font-semibold shadow-sm hover:bg-zinc-200 transition"
            >
              <Globe className="w-3.5 h-3.5 text-rose-500" />
              <span>mrsaqib.me</span>
            </Link>
            <Link
              href="/father-of-ai-in-pakistan"
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-[12px] font-semibold transition"
            >
              Father of AI PK
            </Link>
            <Link
              href="/press"
              className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 text-[12px] font-semibold transition"
            >
              Press Kit
            </Link>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[90vh] flex flex-col rounded-[22px] sm:rounded-[26px] border border-white/15 bg-zinc-950 overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.alt}
              className="w-full max-h-[65vh] sm:max-h-[75vh] object-contain bg-black"
            />
            <div className="p-3.5 sm:p-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-[14px] sm:text-[15px] font-bold text-white">{lightboxItem.title}</h3>
                <p className="text-[12px] sm:text-[12.5px] text-zinc-400">{lightboxItem.caption}</p>
              </div>
              <span className="self-start sm:self-center px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold shrink-0">
                {lightboxItem.tag}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
