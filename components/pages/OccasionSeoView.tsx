import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { CheckCircle2, ChevronRight, HelpCircle, Sparkles } from 'lucide-react';
import {
  GREETING_OCCASION_PAGES,
  OccasionSeoPage,
  getLocalizedOccasionSeo,
} from '@/data/greetingOccasionPages';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';
import { SiteShell } from '@/components/layout/SiteShell';
import { AdSlot } from '@/components/common/AdSlot';
import { ADS_CONFIG } from '@/lib/config/ads';
import { JsonLd } from '@/components/common/JsonLd';
import { getSoftwareAggregateRating } from '@/lib/seo/structuredData';
import { GreetingCardTool } from '@/components/tools/GreetingCardTool';

const NewYearGallerySection = dynamic(
  () => import('@/components/tools/greeting/NewYearGallerySection').then((m) => m.NewYearGallerySection)
);

export function OccasionSeoView({
  page,
  lang,
  useLangPrefix = false,
}: {
  page: OccasionSeoPage;
  lang: Language;
  useLangPrefix?: boolean;
}) {
  const t = UI_TRANSLATIONS[lang];
  const href = (path: string = '') => getLocalizedHref(lang, path, useLangPrefix);
  const canonicalPath = getLocalizedHref(
    lang,
    `cards/${page.slug}`,
    lang !== 'en' || useLangPrefix
  );
  const canonicalUrl = `${SITE_CONFIG.url}${canonicalPath}`;

  const localized = getLocalizedOccasionSeo(page, lang);

  const jsonLdData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: localized.title,
      description: localized.description,
      url: canonicalUrl,
      inLanguage: lang,
      keywords: localized.keywords.join(', '),
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.nav.home,
          item: `${SITE_CONFIG.url}${href('')}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: localized.ui.studioBreadcrumb,
          item: `${SITE_CONFIG.url}${href('greeting-card-maker')}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: localized.h1,
          item: canonicalUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: localized.h1,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      inLanguage: lang,
      keywords: localized.keywords.join(', '),
      description: localized.description,
      url: canonicalUrl,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      aggregateRating: getSoftwareAggregateRating(`card-${page.slug}`),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: localized.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ];

  const otherOccasions = GREETING_OCCASION_PAGES.filter((o) => o.slug !== page.slug);

  return (
    <SiteShell lang={lang} useLangPrefix={useLangPrefix}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <JsonLd data={jsonLdData} />

        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400"
        >
          <Link href={href('')} className="hover:text-zinc-950 dark:hover:text-white">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            href={href('greeting-card-maker')}
            className="hover:text-zinc-950 dark:hover:text-white"
          >
            {localized.ui.studioBreadcrumb}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-zinc-900 dark:text-zinc-200" aria-current="page">
            {localized.badge}
          </span>
        </nav>

        {/* Hero Heading */}
        <header className="mb-6 max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {localized.h1}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
            {localized.subtitle}
          </p>
        </header>

        {/* Top Manual Display Ad Placement below heading */}
        <AdSlot
          placement={`card-${page.slug}-top`}
          slotId={ADS_CONFIG.toolsAdSlot}
          variant="leaderboard"
          className="mb-6 mt-0"
        />

        {/* Pre-configured Interactive Greeting Studio */}
        <section id="card-studio" aria-label={localized.h1}>
          <GreetingCardTool lang={lang} initialOccasion={page.occasionId} />
        </section>

        {/* Bottom Manual Display Ad Placement below greeting card studio */}
        <AdSlot
          placement={`card-${page.slug}-bottom`}
          slotId={ADS_CONFIG.toolsAdSlot}
          variant="in-content"
          className="my-8"
        />

        {/* New Year 2027 Special Gallery (55 Editable Designs) */}
        {page.slug === 'new-year-2027' && <NewYearGallerySection />}

        {/* SEO Highlights & FAQ Section */}
        <div className="mt-12 space-y-10 border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                {localized.ui.whyCreatePrefix}
                {localized.badge}
                {localized.ui.whyCreateSuffix}
              </h2>
              <ul className="mt-4 space-y-3">
                {localized.highlights.map((hl, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                {localized.ui.faqTitle}
              </h2>
              <div className="mt-4 space-y-3">
                {localized.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <h3 className="flex items-start gap-2 text-sm font-semibold text-zinc-950 dark:text-white">
                      <HelpCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                        aria-hidden="true"
                      />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="mt-2 pl-6 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related Search Topics */}
          <div>
            <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
              {localized.ui.popularSearchesPrefix}
              {localized.badge}
              {localized.ui.popularSearchesSuffix}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {localized.keywords.map((kw) => (
                <a
                  key={kw}
                  href="#card-studio"
                  className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {kw}
                </a>
              ))}
            </div>
          </div>

          {/* Internal SEO Linking across Occasions */}
          <div>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              {localized.ui.exploreMoreTitle}
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
              {otherOccasions.map((other) => (
                <Link
                  key={other.slug}
                  href={href(`cards/${other.slug}`)}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden="true" />
                  <span className="truncate">
                    {getLocalizedOccasionSeo(other, lang).badge} {localized.ui.cardsSuffix}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
