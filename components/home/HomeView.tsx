'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Search,
  ArrowRight,
  Copy,
  Gauge,
  CheckCircle2,
  Shield,
  Zap,
  Globe,
  Smartphone,
  Keyboard,
  CaseSensitive,
  Gift,
} from 'lucide-react';
import { motion } from 'motion/react';
import heroBannerImg from '@/src/assets/images/copytara_hero_banner_1795801861515.jpg';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { HOME_EXTRA_COPY } from '@/lib/i18n/pageCopy';
import { SITE_CONFIG, TOOLS_REGISTRY, ToolMeta } from '@/lib/config/site';
import { getToolContent } from '@/lib/i18n/toolContent';
import { useCopyTara } from '@/components/providers/CopyTaraProvider';
import { ToolIcon } from '@/components/common/ToolIcon';
import { AdSlot } from '@/components/common/AdSlot';
import { JsonLd } from '@/components/common/JsonLd';
import { getSoftwareAggregateRating } from '@/lib/seo/structuredData';
import { SavedStrip } from '@/components/tools/SavedStrip';
import { UpcomingFestivalStrip } from '@/components/home/UpcomingFestivalStrip';
import { EMOJIS } from '@/data/emojis';
import { HEART_SYMBOLS } from '@/data/heartSymbols';
import { AESTHETIC_SYMBOLS } from '@/data/aestheticSymbols';
import { KAOMOJI_LIST } from '@/data/kaomoji';
import { KEYBOARD_SYMBOLS } from '@/data/keyboardSymbols';
import { generateFancyStyles } from '@/lib/generators/fancyText';
import { applyCaseTransform, cleanExtraSpaces } from '@/lib/generators/caseConverter';

interface HomeViewProps {
  lang: Language;
  useLangPrefix?: boolean;
}

const HERO_SUGGESTIONS: { label: string; slug: string }[] = [
  { label: 'ai privacy', slug: 'ai-privacy-scrubber' },
  { label: 'discord timestamp', slug: 'discord-timestamp-generator' },
  { label: 'email signature', slug: 'email-signature-generator' },
  { label: 'dead pixel', slug: 'dead-pixel-screen-test' },
  { label: 'keyboard test', slug: 'keyboard-tester' },
  { label: 'speaker cleaner', slug: 'speaker-cleaner' },
  { label: 'greeting card', slug: 'greeting-card-maker' },
  { label: 'em dash', slug: 'keyboard-symbols' },
];

type ToolFilterTab = 'all' | ToolMeta['category'];

export function HomeView({ lang, useLangPrefix = false }: HomeViewProps) {
  const { copyText, setSearchOpen } = useCopyTara();
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];
  const copy = HOME_EXTRA_COPY[lang] ?? HOME_EXTRA_COPY.en;
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const [heroQuery, setHeroQuery] = useState('');
  const [toolFilter, setToolFilter] = useState<ToolFilterTab>('all');
  const [miniFancyInput, setMiniFancyInput] = useState('CopyTara Studio');
  const [miniCaseInput, setMiniCaseInput] = useState('copytara makes EVERY headline clean   & readable.');
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const miniFancyStyles = useMemo(
    () => generateFancyStyles(miniFancyInput).slice(0, 4),
    [miniFancyInput]
  );

  const visibleTools = useMemo(() => {
    if (toolFilter === 'all') return TOOLS_REGISTRY;
    return TOOLS_REGISTRY.filter((tool) => tool.category === toolFilter);
  }, [toolFilter]);

  const trendingEmojis = useMemo(() => EMOJIS.filter((e) => e.trending).slice(0, 12), []);
  const popularHearts = useMemo(() => HEART_SYMBOLS.slice(0, 10), []);
  const aestheticSamples = useMemo(() => AESTHETIC_SYMBOLS.slice(0, 8), []);
  const kaomojiSamples = useMemo(() => KAOMOJI_LIST.slice(0, 6), []);
  const pinnedKeyboard = useMemo(() => KEYBOARD_SYMBOLS.filter((k) => k.featured).slice(0, 8), []);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      setSearchOpen(true);
      return;
    }
    router.push(`${href('search')}#q=${encodeURIComponent(q)}`);
  };

  const canonicalUrl = lang === 'en' ? SITE_CONFIG.url : `${SITE_CONFIG.url}/${lang}`;

  const homeJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      description: t.home.seoDescription,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/icon-512x512.png`,
        width: 512,
        height: 512,
      },
      sameAs: [SITE_CONFIG.parentUrl],
      parentOrganization: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        url: SITE_CONFIG.parentUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: t.home.seoTitle,
      description: t.home.seoDescription,
      url: canonicalUrl,
      inLanguage: lang,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: `${SITE_CONFIG.name} – ${t.home.seoTitle}`,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      inLanguage: lang,
      url: canonicalUrl,
      description: t.home.seoDescription,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      aggregateRating: getSoftwareAggregateRating('copytara-home'),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ];

  return (
    <div className="relative overflow-hidden">
      <JsonLd data={homeJsonLd} />

      {/* Ambient Glow Background Accents */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[550px] w-full max-w-7xl bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl dark:from-indigo-600/15 dark:via-purple-600/5" aria-hidden="true" />

      {/* 1. MAIN EDITORIAL HERO BANNER */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white/60 py-14 sm:py-20 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            {/* Left Copy, Search & Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-2 self-start">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-md dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse dark:bg-indigo-400" />
                  {copy.heroBadge}
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50/90 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-xs backdrop-blur-md dark:border-emerald-700/60 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>🔒 Zero Server Upload · 100% Private</span>
                </div>
              </div>

              <h1 className="mt-5 max-w-2xl text-balance font-display text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-white">
                {t.home.heroHeadline.includes('One Click') ? (
                  <>
                    One Click to Copy.{' '}
                    <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Zero Sign-Up.
                    </span>
                  </>
                ) : (
                  t.home.heroHeadline
                )}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
                {t.home.heroSubtitle}
              </p>

              {/* Global Hero Search Box */}
              <form onSubmit={handleHeroSearchSubmit} className="mt-8 max-w-xl">
                <div className="group flex items-center gap-2 rounded-2xl border border-zinc-200/90 bg-white p-2 shadow-lg shadow-indigo-500/5 transition-all focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 dark:border-zinc-800 dark:bg-zinc-900">
                  <Search className="ml-3 h-5 w-5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder={t.home.heroSearchPlaceholder}
                    aria-label={t.nav.search}
                    className="h-11 w-full bg-transparent px-2 text-sm font-medium text-zinc-950 placeholder-zinc-400 focus:outline-none dark:text-white dark:placeholder-zinc-500"
                  />
                  <button
                    type="submit"
                    className="h-10 shrink-0 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 text-xs font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:opacity-90 hover:scale-[1.02] whitespace-nowrap"
                  >
                    {t.nav.search}
                  </button>
                </div>

                {/* Search Suggestions */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">
                    {t.home.searchSuggestionsLabel}
                  </span>
                  {HERO_SUGGESTIONS.map((s) => (
                    <Link
                      key={s.label}
                      href={href(s.slug)}
                      className="rounded-lg border border-zinc-200 bg-white/80 px-3 py-1 font-medium text-zinc-700 shadow-2xs backdrop-blur-xs transition-all hover:border-indigo-400 hover:bg-indigo-50/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </form>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={href('tools')}
                  className="inline-flex h-12 items-center gap-2.5 rounded-2xl bg-zinc-950 px-6 text-sm font-semibold text-white shadow-xl shadow-zinc-950/10 transition-all hover:bg-indigo-600 hover:scale-[1.02] whitespace-nowrap shrink-0 dark:bg-indigo-600 dark:hover:bg-indigo-500 dark:shadow-indigo-600/20"
                >
                  {t.home.exploreToolsCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#popular-tools"
                  className="inline-flex h-12 items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-6 text-sm font-semibold text-zinc-800 shadow-xs transition-all hover:bg-zinc-50 hover:border-zinc-300 whitespace-nowrap shrink-0 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  {t.home.popularToolsCta}
                </a>
              </div>

              {/* Zero Server Upload Trust Indicators */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50/80 px-3 py-1 font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  Zero Server Upload
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  100% Client-Side Processing
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  No Log-In Required
                </span>
              </div>
            </motion.div>

            {/* Right Main Visual Hero Banner + Instant Quick-Copy Dock */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
              className="flex flex-col justify-between gap-4 lg:col-span-6"
            >
              {/* High-Resolution Studio Hero Banner Image */}
              <div className="group relative aspect-video w-full overflow-hidden rounded-3xl border border-zinc-200/80 bg-zinc-100 shadow-2xl shadow-indigo-500/10 dark:border-zinc-800 dark:bg-zinc-900">
                {!heroImageFailed ? (
                  <Image
                    src={heroBannerImg}
                    alt="CopyTara minimalist creative workspace with tactile keycaps and typography blocks"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageFailed(true)}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 via-indigo-950 to-zinc-900 p-8 text-white">
                    <div className="text-center">
                      <p className="font-display text-2xl font-bold">{SITE_CONFIG.name}</p>
                      <p className="mt-1 text-sm text-zinc-300">{SITE_CONFIG.tagline}</p>
                    </div>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                  <div>
                    <span className="inline-block rounded-md bg-indigo-500/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
                      {copy.bannerEyebrow}
                    </span>
                    <p className="mt-1.5 font-display text-lg font-bold sm:text-xl drop-shadow-sm">
                      {copy.bannerHeadline}
                    </p>
                  </div>
                  <Link
                    href={href('keyboard-symbols')}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-white px-4 text-xs font-bold text-zinc-950 shadow-lg shadow-black/20 transition-all hover:bg-indigo-50 hover:scale-105 whitespace-nowrap"
                  >
                    {copy.bannerCta}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Quick-Copy Daily Dock directly below Hero Banner */}
              <div className="rounded-3xl border border-zinc-200/80 bg-white/80 p-4 shadow-xl shadow-zinc-900/5 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="mb-2.5 flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5 text-indigo-500" />
                    {copy.dockTitle}
                  </span>
                  <span className="text-[11px] text-zinc-400">{copy.dockHint}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {[
                    { value: '—', label: 'Em Dash' },
                    { value: '°', label: 'Degree' },
                    { value: '™', label: 'Trademark' },
                    { value: '£', label: 'Pound' },
                    { value: '♡', label: 'Heart' },
                    { value: '🫶', label: 'Emoji' },
                    { value: '✨', label: 'Sparkle' },
                    { value: '©', label: 'Copyright' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() =>
                        void copyText(item.value, {
                          id: `hero-dock-${item.label}`,
                          label: item.label,
                          category: 'Quick Copy',
                          route: '/',
                        })
                      }
                      title={`Copy ${item.label}`}
                      className="group/btn flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-2 py-3 text-center transition-all hover:border-indigo-500 hover:bg-white hover:scale-105 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950/80 dark:hover:border-indigo-500 dark:hover:bg-zinc-900"
                    >
                      <span className="text-lg font-bold text-zinc-950 transition-transform group-hover/btn:scale-110 dark:text-white">
                        {item.value}
                      </span>
                      <span className="mt-1 w-full truncate text-[10px] font-medium text-zinc-500 group-hover/btn:text-indigo-600 dark:text-zinc-400 dark:group-hover/btn:text-indigo-400">
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Auto-shown PDFTara-style Festival Countdown & Celebration Strip (8 days before -> 24h Celebration -> auto-hidden) */}
      <UpcomingFestivalStrip lang={lang} useLangPrefix={useLangPrefix} />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6">
        {/* Ad Slot 1: Leaderboard below Hero */}
        <AdSlot placement="homepage-below-hero" variant="leaderboard" className="my-0" />

        {/* 2. ALL 15 TOOLS WITH INTERACTIVE CATEGORY FILTER */}
        <section id="popular-tools" className="scroll-mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                {t.home.popularToolsTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                {t.home.popularToolsDesc}
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900">
              {(
                [
                  { id: 'all', label: `${copy.tabs.all} (${TOOLS_REGISTRY.length})` },
                  { id: 'symbols', label: copy.tabs.symbols },
                  { id: 'text', label: copy.tabs.text },
                  { id: 'generators', label: copy.tabs.generators },
                  { id: 'utilities', label: copy.tabs.utilities },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setToolFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    toolFilter === tab.id
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {visibleTools.map((tool) => {
              const info = getToolContent(tool.slug, lang);
              return (
                <Link
                  key={tool.slug}
                  href={href(tool.slug)}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-400">
                        <ToolIcon name={tool.iconName} />
                      </span>
                      <span className="truncate text-xs text-zinc-400">{tool.samplePreview}</span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-zinc-950 dark:text-white">
                      {info.h1}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {info.shortDesc}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    {t.common.openTool}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. QUICK WORKSPACE: EM DASH/DEGREE/TRADEMARK + LIVE CASE CONVERTER */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Keyboard className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    {t.nav.keyboardSymbols}
                  </h2>
                </div>
                <Link href={href('keyboard-symbols')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap">
                  All Shortcuts →
                </Link>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                {copy.keyboardCardDesc}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {pinnedKeyboard.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      void copyText(item.symbol, {
                        id: item.id,
                        label: item.name,
                        category: item.category,
                        route: '/keyboard-symbols',
                      })
                    }
                    className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-2 py-3 text-center transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <span className="text-xl font-semibold text-zinc-950 dark:text-white">{item.symbol}</span>
                    <span className="mt-1 w-full truncate text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                      {item.name}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] text-zinc-400">{item.htmlEntity}</span>
                  </button>
                ))}
              </div>
            </div>
            <Link
              href={href('keyboard-symbols')}
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {copy.keyboardCardCta}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CaseSensitive className="h-5 w-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                    {t.nav.caseConverter}
                  </h2>
                </div>
                <Link href={href('case-converter')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400 whitespace-nowrap">
                  11 Modes →
                </Link>
              </div>
              <textarea
                value={miniCaseInput}
                onChange={(e) => setMiniCaseInput(e.target.value)}
                rows={3}
                aria-label="Quick text case converter input"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-950 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:focus:bg-zinc-950"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {(
                  [
                    { label: 'Sentence case', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'sentence')) },
                    { label: 'Title Case', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'title')) },
                    { label: 'UPPERCASE', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'upper')) },
                    { label: 'lowercase', fn: () => setMiniCaseInput(applyCaseTransform(miniCaseInput, 'lower')) },
                    { label: 'Clean Spaces', fn: () => setMiniCaseInput(cleanExtraSpaces(miniCaseInput)) },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={btn.fn}
                    className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-semibold text-zinc-800 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() =>
                  miniCaseInput &&
                  void copyText(miniCaseInput, {
                    id: 'home-case-out',
                    label: 'Converted Text',
                    category: 'Case Converter',
                    route: '/case-converter',
                  })
                }
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {t.common.copy}
              </button>
              <Link
                href={href('case-converter')}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {t.common.openTool}
              </Link>
            </div>
          </div>
        </section>

        {/* 4. ALL TOOL CATEGORIES */}
        <section>
          <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            {t.home.allCategoriesTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: copy.categories.emojisExpressions,
                links: [
                  { slug: 'emojis', label: t.nav.emojis },
                  { slug: 'kaomoji', label: t.nav.kaomoji },
                ],
              },
              {
                title: copy.categories.symbolsGlyphs,
                links: [
                  { slug: 'heart-symbols', label: t.nav.heartSymbols },
                  { slug: 'aesthetic-symbols', label: t.nav.aestheticSymbols },
                  { slug: 'keyboard-symbols', label: t.nav.keyboardSymbols },
                  { slug: 'arrows-signs', label: t.nav.arrowsSigns },
                  { slug: 'unicode-symbols', label: t.nav.unicodeSymbols },
                ],
              },
              {
                title: copy.categories.textGenerators,
                links: [
                  { slug: 'greeting-card-maker', label: t.nav.greetingCard },
                  { slug: 'email-signature-generator', label: t.nav.emailSignature },
                  { slug: 'linkedin-x-formatter', label: t.nav.linkedinFormatter },
                  { slug: 'discord-timestamp-generator', label: t.nav.discordTimestamp },
                  { slug: 'fancy-text', label: t.nav.fancyText },
                  { slug: 'case-converter', label: t.nav.caseConverter },
                  { slug: 'gaming-nicknames', label: t.nav.gamingNicknames },
                  { slug: 'instagram-bio-maker', label: t.nav.instagramBio },
                  { slug: 'discord-name-generator', label: t.nav.discordNames },
                  { slug: 'roblox-nickname-generator', label: t.nav.robloxNames },
                ],
              },
              {
                title: copy.categories.interactiveUtilities,
                links: [
                  { slug: 'ai-privacy-scrubber', label: t.nav.privacyScrubber },
                  { slug: 'mic-webcam-tester', label: t.nav.micWebcamTest },
                  { slug: 'dead-pixel-screen-test', label: t.nav.deadPixelTest },
                  { slug: 'keyboard-tester', label: t.nav.keyboardTester },
                  { slug: 'speaker-cleaner', label: t.nav.speakerCleaner },
                  { slug: 'invisible-text', label: t.nav.invisibleText },
                  { slug: 'car-speed-test', label: t.nav.speedTest },
                  { slug: 'favorites', label: t.nav.favorites },
                  { slug: 'recently-used', label: t.nav.recentlyUsed },
                ],
              },
            ].map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {group.links.map((l) => (
                    <li key={l.slug}>
                      <Link
                        href={href(l.slug)}
                        className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                        <span>{l.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 5. TRENDING EMOJIS & POPULAR HEART SYMBOLS */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {t.home.trendingEmojisTitle}
              </h2>
              <Link href={href('emojis')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                {t.common.viewAll} →
              </Link>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {trendingEmojis.map((em) => (
                <button
                  key={em.id}
                  type="button"
                  onClick={() => void copyText(em.char, { id: em.id, label: em.name, category: em.category, route: '/emojis' })}
                  title={`Copy ${em.name}`}
                  className="flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-2xl transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  {em.char}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {t.home.heartSymbolsTitle}
              </h2>
              <Link href={href('heart-symbols')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                {t.common.viewAll} →
              </Link>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {popularHearts.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => void copyText(h.symbol, { id: h.id, label: h.name, category: h.category, route: '/heart-symbols' })}
                  title={`Copy ${h.name}`}
                  className="flex h-12 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-xl transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  {h.symbol}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 6. AESTHETIC SYMBOLS & KAOMOJI COLLECTION */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {t.home.aestheticTitle}
              </h2>
              <Link href={href('aesthetic-symbols')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                {t.common.viewAll} →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {aestheticSamples.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => void copyText(a.symbol, { id: a.id, label: a.name, category: a.category, route: '/aesthetic-symbols' })}
                  className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 px-2 py-3 text-center transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <span className="truncate text-base font-medium text-zinc-950 dark:text-white">{a.symbol}</span>
                  <span className="mt-1 w-full truncate text-[11px] text-zinc-500">{a.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {t.home.kaomojiTitle}
              </h2>
              <Link href={href('kaomoji')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                {t.common.viewAll} →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {kaomojiSamples.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => void copyText(k.kaomoji, { id: k.id, label: k.name, category: k.category, route: '/kaomoji' })}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-3 text-left transition-colors hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <span className="truncate text-sm font-medium text-zinc-950 dark:text-white">{k.kaomoji}</span>
                  <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Ad Slot 2: Mid-Page In-Content */}
        <AdSlot placement="homepage-mid" variant="in-content" />

        {/* 7. LIVE FANCY TEXT PREVIEW + GAMING NICKNAMES PREVIEW */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                {t.home.fancyPreviewTitle}
              </h2>
              <Link href={href('fancy-text')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                25+ Styles →
              </Link>
            </div>
            <input
              type="text"
              value={miniFancyInput}
              onChange={(e) => setMiniFancyInput(e.target.value)}
              placeholder="Type here to preview Unicode fonts..."
              aria-label="Preview fancy text input"
              className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-indigo-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-white"
            />
            <div className="mt-3 space-y-2">
              {miniFancyStyles.map((st) => (
                <div
                  key={st.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] text-zinc-500">{st.name}</div>
                    <div className="truncate text-base text-zinc-950 dark:text-white">{st.output}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(st.output, { id: `home-f-${st.id}`, label: st.name, category: 'Fancy Text', route: '/fancy-text' })}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-zinc-950 px-3 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
                  >
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    {t.common.copy}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                  {t.home.nicknamesPreviewTitle}
                </h2>
                <Link href={href('gaming-nicknames')} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                  {t.common.openTool} →
                </Link>
              </div>
              <div className="space-y-2.5">
                {['꧁༒VortexFPS༒꧂', '★彡 ShadowAce 彡★', '⚡Kairo_PRO⚡', '『 FrostNyx 』'].map((nick) => (
                  <div
                    key={nick}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <span className="truncate text-sm font-semibold text-zinc-950 dark:text-white">{nick}</span>
                    <button
                      type="button"
                      onClick={() => void copyText(nick, { id: `home-n-${nick}`, label: 'Gaming Nickname', category: 'Gaming Nicknames', route: '/gaming-nicknames' })}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:border-indigo-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      {t.common.copy}
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href={href('gaming-nicknames')}
              className="mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
            >
              Customize for Free Fire, PUBG, BGMI & Valorant
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 8. INVISIBLE TEXT + BIO MAKER + DISCORD + ROBLOX PREVIEWS */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Invisible Text Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {t.home.invisiblePreviewTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                Copy clean Hangul Filler (U+3164) or Braille Blank (U+2800) characters for line breaks and layout spacing.
              </p>
              <div className="mt-4 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2.5 font-mono text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950">
                [ ␣␣␣␣␣ ] 5× U+3164
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => void copyText('\u3164', { id: 'home-inv', label: 'Invisible Character U+3164', category: 'Invisible Text', route: '/invisible-text' })}
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy Blank
              </button>
              <Link
                href={href('invisible-text')}
                className="inline-flex h-9 items-center justify-center rounded-xl border border-zinc-200 px-3 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {t.common.openTool}
              </Link>
            </div>
          </div>

          {/* Instagram Bio Maker Preview */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {t.home.bioPreviewTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                13 niche templates, live 150-character preview, fancy text inserts, and dividers.
              </p>
              <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                🎬 Visual stories & creative edits<br />
                ✨ New uploads Tue & Fri<br />
                📍 Portfolio below ↓
              </div>
            </div>
            <Link
              href={href('instagram-bio-maker')}
              className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-indigo-600"
            >
              Build Your Bio
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Discord & Roblox Previews */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                {t.home.discordPreviewTitle} & {t.home.robloxPreviewTitle}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                Platform-aware display names and username ideas built around real character rules.
              </p>
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-950">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">✦ 𝓷𝓸𝓿𝓪 ✦</span>
                  <Link href={href('discord-name-generator')} className="font-semibold text-indigo-600 dark:text-indigo-400">Discord →</Link>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-950">
                  <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">PixelBlox_99</span>
                  <Link href={href('roblox-nickname-generator')} className="font-semibold text-indigo-600 dark:text-indigo-400">Roblox →</Link>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href={href('discord-name-generator')}
                className="inline-flex h-9 items-center justify-center rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Discord Tool
              </Link>
              <Link
                href={href('roblox-nickname-generator')}
                className="inline-flex h-9 items-center justify-center rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Roblox Tool
              </Link>
            </div>
          </div>
        </section>

        {/* 8B. GREETING & SURPRISE CARD MAKER HIGHLIGHT */}
        <section className="rounded-3xl border border-rose-200/80 bg-gradient-to-br from-rose-50 via-white to-amber-50 p-6 sm:p-8 dark:border-rose-900/50 dark:from-rose-950/30 dark:via-zinc-900 dark:to-amber-950/20">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                <Gift className="h-4 w-4" aria-hidden="true" />
                <span>New Year 2027 · Black Friday · Birthday · Festive</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                {t.nav.greetingCard}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Build interactive animated envelope cards with 100+ wishes, fireworks &amp; confetti effects, secret gift/coupon links, instant shareable URLs, and 1080×1350 PNG download—zero login needed.
              </p>
            </div>
            <Link
              href={href('greeting-card-maker')}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-rose-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-rose-500 whitespace-nowrap"
            >
              Create Free Surprise Card
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 9. CAR SPEED TEST PREVIEW */}
        <section className="rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-white sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400">
                <Gauge className="h-4 w-4" aria-hidden="true" />
                <span>Entertainment Simulation Only · No GPS</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {t.home.speedPreviewTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Experience an interactive digital automotive instrument cluster in your browser with KM/H & MPH switching, 0–100 virtual sprint timing, and reaction challenges.
              </p>
            </div>
            <Link
              href={href('car-speed-test')}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              Launch Virtual Simulator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 10. FAVORITES & RECENTLY USED PREVIEW */}
        <SavedStrip lang={lang} useLangPrefix={useLangPrefix} />

        {/* Ad Slot 3: Pre-Footer Multiplex / Banner */}
        <AdSlot placement="homepage-pre-footer" variant="footer" />

        {/* 10B. ZERO SERVER UPLOAD & 100% PRIVATE CLIENT-SIDE GUARANTEE */}
        <section className="rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-indigo-500/10 p-6 sm:p-8 dark:border-emerald-500/20 dark:from-emerald-950/40 dark:via-zinc-900 dark:to-indigo-950/30">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-100/80 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Zero Server Upload · 100% Client-Side Privacy</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
                Your Data Never Leaves Your Device.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Every single tool on CopyTara—including fancy text conversions, speaker water eject sound frequencies, mic/camera hardware tests, and AI privacy prompt scrubbing—runs 100% locally in your browser JavaScript engine. No keystrokes, audio streams, or clipboard contents are ever uploaded to any server.
              </p>
            </div>
            <Link
              href={href('privacy-policy')}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 shadow-md shadow-emerald-600/20 whitespace-nowrap"
            >
              Privacy Policy &amp; Security
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 11. WHY USE COPYTARA + HOW IT WORKS + FEATURES */}
        <section className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-12 lg:grid-cols-3 dark:border-zinc-800">
          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              {t.home.whyUseTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {copy.whyUseBody}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              {t.home.howWorksTitle}
            </h2>
            <ol className="mt-3 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
              {copy.howWorksSteps.map((step, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
              {t.home.featuresTitle}
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300">
              <li className="flex items-center gap-2"><Zap className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" /> {copy.featuresList[0]}</li>
              <li className="flex items-center gap-2"><Shield className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" /> {copy.featuresList[1]}</li>
              <li className="flex items-center gap-2"><Globe className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" /> {copy.featuresList[2]}</li>
              <li className="flex items-center gap-2"><Smartphone className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" /> {copy.featuresList[3]}</li>
            </ul>
          </div>
        </section>

        {/* 12. FAQs */}
        <section className="border-t border-zinc-200 pt-12 dark:border-zinc-800">
          <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
            {t.home.faqTitle}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 13. SEO INFORMATIONAL CONTENT */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
            {t.home.seoArticleTitle}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 text-sm leading-relaxed text-zinc-600 md:grid-cols-2 dark:text-zinc-300">
            <p>{copy.seoArticleP1}</p>
            <p>{copy.seoArticleP2}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
            <Link href={href('keyboard-symbols')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.keyboardSymbols}</Link>
            <Link href={href('case-converter')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.caseConverter}</Link>
            <Link href={href('heart-symbols')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.heartSymbols}</Link>
            <Link href={href('emojis')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.emojis}</Link>
            <Link href={href('fancy-text')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.fancyText}</Link>
            <Link href={href('greeting-card-maker')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.greetingCard}</Link>
            <Link href={href('instagram-bio-maker')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.instagramBio}</Link>
            <Link href={href('ai-privacy-scrubber')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.privacyScrubber}</Link>
            <Link href={href('discord-timestamp-generator')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.discordTimestamp}</Link>
            <Link href={href('linkedin-x-formatter')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.linkedinFormatter}</Link>
            <Link href={href('email-signature-generator')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.emailSignature}</Link>
            <Link href={href('mic-webcam-tester')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.micWebcamTest}</Link>
            <Link href={href('dead-pixel-screen-test')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.deadPixelTest}</Link>
            <Link href={href('keyboard-tester')} className="hover:underline inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {t.nav.keyboardTester}</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
