import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Bot,
  Camera,
  Code2,
  Flame,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { FaGithub, FaWhatsapp } from 'react-icons/fa';

const PREVIEW_IMAGE = 'https://www.mrsaqib.me/images/saqib-x-salu/saqib-x-salu-ego-295.jpg';
const AVATAR_IMAGE = 'https://ik.imagekit.io/mrsaqib/mrsaqib242-img1_yPzIc8MWvY.png';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  tag: string;
  alt: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'ego-295',
    src: '/images/saqib-x-salu/saqib-x-salu-ego-295.jpg',
    title: 'Saqib x Salu — EGO 295',
    tag: 'Saqib x Salu',
    alt: 'Saqib x Salu poster — Same Vibe, Same Goal, Forever',
    caption: '“Don’t Try To Copy Us.” — Saqib x Salu · Same Vibe, Same Goal, Forever.',
  },
  {
    id: 'brothers-by-attitude',
    src: '/images/saqib-x-salu/saqib-x-salu-brothers-by-attitude.jpg',
    title: 'Friends by Choice, Brothers by Attitude',
    tag: 'Saqib x Salu',
    alt: 'Saqib x Salu — Friends by choice, brothers by attitude',
    caption: 'Friends by choice, brothers by attitude — << SAQIB X SALU >>.',
  },
  {
    id: 'rooftop-edition',
    src: '/images/saqib-x-salu/saqib-x-salu-rooftop.jpg',
    title: 'Saqib x Salu — Rooftop Edition',
    tag: 'Saqib x Salu',
    alt: 'Saqib x Salu monochrome rooftop visual',
    caption: 'Monochrome rooftop visual — Saqib x Salu.',
  },
];

interface DuoProfile {
  id: 'salu' | 'saqib';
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

const DUO_PROFILES: DuoProfile[] = [
  {
    id: 'salu',
    name: 'Salu (Salar)',
    alias: 'Salu · Saqib x Salu',
    roleTitle: 'Co-Creator & Creative Vision',
    badge: 'Saqib x Salu',
    accentBorder: 'border-rose-500/35 hover:border-rose-400/60',
    accentBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    accentText: 'text-rose-400',
    summary:
      'Co-creator of the Saqib x Salu (Salar x Saqib) collaboration — bringing creative direction, brotherhood unity, and signature visual identity.',
    highlights: [
      'Saqib x Salu Co-Creator',
      'Creative Direction & Strategy',
      'Brotherhood & Brand Identity',
    ],
  },
  {
    id: 'saqib',
    name: 'Muhammad Saqib',
    alias: 'Mr Saqib · mrsaqib242 · Saqib 242',
    roleTitle: 'Lead Software & AI Architect',
    badge: 'Saqib x Salu',
    accentBorder: 'border-amber-500/35 hover:border-amber-400/60',
    accentBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    accentText: 'text-amber-400',
    summary:
      'Full-stack Next.js engineer, heavy backend architect, and zero-trust cyber security specialist from Gojra, Pakistan — building high-performance web systems and applied AI tools.',
    highlights: [
      'Next.js, Heavy Backend & Supabase RLS',
      'Zero-Trust Cyber Security',
      'Saqib MD Bot & Applied AI',
    ],
  },
];

export default function SaqibXSaluPage() {
  const [selectedId, setSelectedId] = useState<'salu' | 'saqib'>('salu');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const activeProfile = DUO_PROFILES.find((f) => f.id === selectedId) ?? DUO_PROFILES[0];

  return (
    <div className="min-h-screen w-full bg-[#050507] text-zinc-100 flex flex-col justify-between px-3 py-5 sm:p-8 md:p-10 relative overflow-hidden selection:bg-rose-500/30 selection:text-white">
      <Head>
        <title key="title">Saqib x Salu — Same Vibe · Same Goal · Forever</title>
        <meta
          key="description"
          name="description"
          content="Saqib x Salu — Friends by choice, brothers by attitude. Private showcase featuring Saqib (mrsaqib242) and Salu."
        />
        <meta key="robots" name="robots" content="noindex, nofollow, noarchive, nosnippet" />
        <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />

        {/* OpenGraph Preview */}
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:title" property="og:title" content="Saqib x Salu — Same Vibe · Same Goal · Forever" />
        <meta
          key="og:description"
          property="og:description"
          content="Saqib x Salu — Friends by choice, brothers by attitude."
        />
        <meta key="og:image" property="og:image" content={PREVIEW_IMAGE} />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:image" name="twitter:image" content={PREVIEW_IMAGE} />
      </Head>

      {/* AMBIENT BACKDROP */}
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

      {/* HEADER & NAVIGATION */}
      <header className="relative z-10 w-full max-w-[980px] mx-auto flex flex-col gap-3.5 mb-6 sm:mb-8 px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-2 text-[20px] sm:text-[26px] font-black tracking-[-0.03em] text-white leading-tight">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>Saqib x Salu</span>
            </span>
            <div className="flex items-center gap-2 mt-1.5 pl-1 sm:pl-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
              <span className="text-[13.5px] sm:text-[16px] font-medium tracking-[-0.01em] text-zinc-400">
                Same Vibe · Same Goal · Forever
              </span>
            </div>
          </div>

          <p className="hidden sm:block max-w-[240px] text-[12px] leading-[1.5] font-medium text-zinc-400 text-right">
            Friends by choice,
            <br />
            brothers by attitude.
            <br />
            &lt;&lt; Saqib x Salu &gt;&gt;
          </p>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1 text-[11.5px] sm:text-[12px] font-semibold text-zinc-300"
        >
          <Link
            href="/"
            className="shrink-0 px-3 sm:px-3.5 py-1.5 rounded-full bg-white text-zinc-950 font-bold shadow-sm hover:bg-zinc-200 transition"
          >
            Main Site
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

      {/* MAIN CONTENT */}
      <main className="relative z-10 flex-1 w-full max-w-[980px] mx-auto space-y-6 sm:space-y-8">
        {/* HERO & INTERACTIVE DUO SPOTLIGHT */}
        <section className="rounded-[28px] sm:rounded-[34px] border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-5 sm:p-8 md:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.65)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 text-[11px] font-mono uppercase tracking-[0.16em]">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              <span>Saqib x Salu · Brotherhood Archive</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-[11px] font-mono">
              EGO - 295
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-5 items-center">
            <div className="space-y-3">
              <h1 className="text-[28px] sm:text-[42px] md:text-[46px] font-black tracking-[-0.035em] leading-[1.08] text-white">
                Saqib x Salu —{' '}
                <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                  Brothers by Attitude
                </span>
              </h1>
              <p className="text-[14px] sm:text-[16.5px] text-zinc-300 leading-[1.7] max-w-3xl">
                Friends by choice, brothers by attitude. Official private showcase of{' '}
                <strong className="text-rose-300">Saqib x Salu</strong> (
                <strong className="text-white">Muhammad Saqib / mrsaqib242</strong> &amp;{' '}
                <strong className="text-white">Salu / Salar</strong>) — Same Vibe, Same Goal,
                Forever.
              </p>
            </div>

            <figure className="w-full max-w-[230px] sm:max-w-[260px] md:max-w-none mx-auto rounded-[24px] border border-rose-500/30 bg-black/60 p-2 shadow-[0_15px_45px_rgba(244,63,94,0.18)]">
              <img
                src="/images/saqib-x-salu/saqib-x-salu-ego-295.jpg"
                alt="Saqib x Salu — Same Vibe, Same Goal, Forever"
                fetchPriority="high"
                className="w-full aspect-square object-cover rounded-[18px]"
              />
              <figcaption className="pt-2 px-1 text-center text-[11px] font-medium text-zinc-400">
                Saqib x Salu · EGO 295
              </figcaption>
            </figure>
          </div>

          {/* Interactive Member Selector */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {DUO_PROFILES.map((member) => {
              const isActive = member.id === selectedId;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedId(member.id)}
                  className={`min-w-0 text-left rounded-[18px] sm:rounded-[22px] border p-3 sm:p-5 transition-all cursor-pointer ${
                    isActive
                      ? `${member.accentBorder} bg-white/[0.06] shadow-lg sm:scale-[1.01]`
                      : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5 sm:mb-2">
                    <span
                      className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full border text-[9.5px] sm:text-[10.5px] font-semibold truncate ${member.accentBadge}`}
                    >
                      {member.badge}
                    </span>
                    <Sparkles
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? member.accentText : 'text-zinc-600'}`}
                    />
                  </div>
                  <h2 className="text-[14px] sm:text-[20px] font-extrabold text-white tracking-tight truncate">
                    {member.name}
                  </h2>
                  <p className="text-[11px] sm:text-[12px] text-zinc-400 mt-0.5 line-clamp-2 sm:line-clamp-none leading-snug">
                    {member.roleTitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Profile Detail Card */}
          <div className="rounded-[24px] border border-white/10 bg-black/50 p-4 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className={`text-[11px] font-mono uppercase tracking-[0.15em] ${activeProfile.accentText}`}>
                  {activeProfile.alias}
                </p>
                <h3 className="text-[18px] sm:text-[22px] font-bold text-white mt-0.5">
                  {activeProfile.name} — {activeProfile.roleTitle}
                </h3>
              </div>
              <span className={`px-3 py-1 rounded-full border text-[11px] font-semibold ${activeProfile.accentBadge}`}>
                Saqib x Salu
              </span>
            </div>
            <p className="text-[13.5px] sm:text-[15px] text-zinc-300 leading-relaxed">
              {activeProfile.summary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {activeProfile.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11.5px] text-zinc-200"
                >
                  <Zap className={`w-3 h-3 ${activeProfile.accentText}`} />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* VISUAL GALLERY */}
        <section
          id="saqib-x-salu-gallery"
          className="scroll-mt-10 rounded-[28px] sm:rounded-[34px] border border-white/10 bg-zinc-950/80 backdrop-blur-xl p-5 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
              <Camera className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
              <span>Saqib x Salu Official Visuals</span>
            </h2>
            <span className="px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-semibold">
              3 Posters
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
            {GALLERY_ITEMS.map((item) => (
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
                  <h3 className="text-[12.5px] sm:text-[15px] font-bold text-white group-hover:text-rose-300 transition-colors leading-snug line-clamp-2 sm:line-clamp-none">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] sm:text-[12px] text-zinc-400 leading-relaxed line-clamp-2 sm:line-clamp-none">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ABOUT SAQIB X SALU */}
        <section className="rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4">
          <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
            <Award className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400 shrink-0" />
            <span>Saqib x Salu — Same Vibe, Same Goal</span>
          </h2>

          <div className="p-4 sm:p-6 rounded-[24px] bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
            <img
              src={AVATAR_IMAGE}
              alt="Muhammad Saqib (mrsaqib242)"
              width={104}
              height={104}
              loading="lazy"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-[22px] object-cover border border-white/20 shadow-lg shrink-0"
            />
            <div className="space-y-3 text-[13.5px] sm:text-[15px] text-zinc-300 leading-[1.75]">
              <p>
                <strong className="text-white">Saqib x Salu</strong> brings together{' '}
                <strong className="text-rose-300">Salu (Salar)</strong> and{' '}
                <strong className="text-amber-300">Muhammad Saqib (Mr Saqib / mrsaqib242)</strong>{' '}
                — combining creative style and brotherhood with full-stack Next.js engineering,
                heavy backend systems, and cyber security.
              </p>
              <p>
                Friends by choice, brothers by attitude — built to stand apart with one shared
                mindset.
              </p>
            </div>
          </div>
        </section>

        {/* PORTFOLIO & SYSTEMS */}
        <section className="rounded-[26px] sm:rounded-[32px] border border-white/10 bg-zinc-950/75 p-5 sm:p-8 space-y-4">
          <h2 className="text-[20px] sm:text-[26px] font-bold tracking-[-0.03em] text-white flex items-center gap-2.5">
            <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 shrink-0" />
            <span>Explore Main Portfolio &amp; Tools</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12.5px] sm:text-[13.5px]">
            <Link
              href="/projects"
              className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
            >
              <div className="flex items-center justify-between font-bold text-white">
                <span className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-amber-400 shrink-0" /> Production Projects
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
              </div>
              <p className="text-zinc-400">
                Full-stack Next.js storefronts, SaaS portals, and zero-trust security builds.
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
              href="/father-of-ai-in-pakistan"
              className="p-4 rounded-[20px] bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 transition space-y-1.5 group"
            >
              <div className="flex items-center justify-between font-bold text-white">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" /> Father of AI in Pakistan
                </span>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white" />
              </div>
              <p className="text-zinc-400">
                AI research dossier and free prompt engineering hub on mrsaqib.me.
              </p>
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
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 w-full max-w-[600px] mx-auto mt-10 text-center space-y-3 px-4 pb-4">
        <p className="text-[11.5px] leading-relaxed text-zinc-500">
          Saqib x Salu — Same Vibe · Same Goal · Forever.
        </p>

        <div className="pt-1 flex flex-col items-center gap-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-[13px] font-bold tracking-[-0.01em] text-white">
              Saqib x Salu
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
