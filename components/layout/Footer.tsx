'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Sun, Moon, Monitor, Globe, Shield } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useCopyTara } from '@/components/providers/CopyTaraProvider';
import { SITE_CONFIG } from '@/lib/config/site';
import {
  Language,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  getLocalizedHref,
  isValidLanguage,
} from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface FooterProps {
  lang: Language;
  useLangPrefix?: boolean;
}

export function Footer({ lang, useLangPrefix = false }: FooterProps) {
  const { theme, setTheme } = useCopyTara();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const handleLanguageChange = (nextLang: Language) => {
    const parts = pathname.split('/').filter(Boolean);
    const slug = parts.length > 0 && isValidLanguage(parts[0]) ? parts.slice(1).join('/') : parts.join('/');
    router.push(getLocalizedHref(nextLang, slug, nextLang !== 'en'));
  };

  return (
    <footer className="border-t border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Column 1: Brand & Zero Server Upload Guarantee */}
          <div className="lg:col-span-1">
            <Link href={href('')} className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {t.footer.description}
            </p>
            <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3 text-xs dark:border-emerald-500/30 dark:bg-emerald-950/30">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Zero Server Upload</span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                100% Client-Side Privacy. Your clipboard data, audio tests, and text never touch a remote server.
              </p>
            </div>
            <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-indigo-500/25 bg-indigo-500/5 px-3 py-2.5 dark:border-indigo-500/30 dark:bg-indigo-950/30">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-[10px] font-bold tracking-wider text-white shadow-xs">
                GDPR
              </div>
              <div>
                <div className="flex items-center gap-1 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                  <span>GDPR & CCPA Compliant</span>
                </div>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                  Strict Data Privacy & Local Browser Processing.
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs font-medium text-zinc-400 dark:text-zinc-500">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Popular Symbols (7 items) */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {t.footer.colPopular}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={href('emojis')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.emojis}
                </Link>
              </li>
              <li>
                <Link href={href('heart-symbols')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.heartSymbols}
                </Link>
              </li>
              <li>
                <Link href={href('aesthetic-symbols')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.aestheticSymbols}
                </Link>
              </li>
              <li>
                <Link href={href('kaomoji')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.kaomoji}
                </Link>
              </li>
              <li>
                <Link href={href('unicode-symbols')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.unicodeSymbols}
                </Link>
              </li>
              <li>
                <Link href={href('arrows-signs')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.arrowsSigns}
                </Link>
              </li>
              <li>
                <Link href={href('keyboard-symbols')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.keyboardSymbols}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Generators & Bios (7 items) */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {t.footer.colGenerators}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={href('fancy-text')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.fancyText}
                </Link>
              </li>
              <li>
                <Link href={href('case-converter')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.caseConverter}
                </Link>
              </li>
              <li>
                <Link href={href('gaming-nicknames')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.gamingNicknames}
                </Link>
              </li>
              <li>
                <Link href={href('instagram-bio-maker')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.instagramBio}
                </Link>
              </li>
              <li>
                <Link href={href('greeting-card-maker')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.greetingCard}
                </Link>
              </li>
              <li>
                <Link href={href('invisible-text')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.invisibleText}
                </Link>
              </li>
              <li>
                <Link href={href('discord-name-generator')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.discordNames}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Explore & Utilities (7 items) */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {t.footer.colExplore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={href('speaker-cleaner')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.speakerCleaner}
                </Link>
              </li>
              <li>
                <Link href={href('ai-privacy-scrubber')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.privacyScrubber}
                </Link>
              </li>
              <li>
                <Link href={href('keyboard-tester')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.keyboardTester}
                </Link>
              </li>
              <li>
                <Link href={href('dead-pixel-screen-test')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.deadPixelTest}
                </Link>
              </li>
              <li>
                <Link href={href('mic-webcam-tester')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.micWebcamTest}
                </Link>
              </li>
              <li>
                <Link href={href('car-speed-test')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.speedTest}
                </Link>
              </li>
              <li>
                <Link href={href('tools')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.nav.allTools}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Company & Legal (8 items) */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
              {t.footer.colCompany}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={href('about')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link href={href('contact')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.contact}
                </Link>
              </li>
              <li>
                <Link href={href('faq')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.faq}
                </Link>
              </li>
              <li>
                <Link href={href('privacy-policy')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href={href('terms')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href={href('cookies-policy')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.cookies}
                </Link>
              </li>
              <li>
                <Link href={href('disclaimer')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.disclaimer}
                </Link>
              </li>
              <li>
                <Link href={href('accessibility')} className="hover:text-zinc-950 dark:hover:text-white">
                  {t.footer.accessibility}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-zinc-200 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span>
              © {new Date().getFullYear()} {SITE_CONFIG.name}. {t.footer.copyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.footer.partOf}{' '}
              <a
                href={SITE_CONFIG.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-900 hover:text-indigo-600 dark:text-zinc-200 dark:hover:text-indigo-400"
              >
                {SITE_CONFIG.parentBrand}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <Link href={href('contact')} className="hover:text-zinc-950 dark:hover:text-white">
              {t.footer.contact}
            </Link>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-zinc-950 dark:hover:text-white">
              {t.footer.sitemap}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Language Select */}
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900">
              <Globe className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              <span className="sr-only">{t.common.language}</span>
              <select
                value={lang}
                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                className="bg-transparent text-xs font-medium text-zinc-800 focus:outline-none dark:text-zinc-200"
              >
                {SUPPORTED_LANGUAGES.map((code) => (
                  <option key={code} value={code} className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                    {LANGUAGE_META[code].nativeName}
                  </option>
                ))}
              </select>
            </label>

            {/* Theme Segmented Selector */}
            <div
              role="group"
              aria-label="Theme preference"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-label={t.common.themeLight}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                  theme === 'light'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                }`}
              >
                <Sun className="h-3 w-3" aria-hidden="true" />
                {t.common.themeLight}
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-label={t.common.themeDark}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                  theme === 'dark'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                }`}
              >
                <Moon className="h-3 w-3" aria-hidden="true" />
                {t.common.themeDark}
              </button>
              <button
                type="button"
                onClick={() => setTheme('system')}
                aria-label={t.common.themeSystem}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                  theme === 'system'
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
                }`}
              >
                <Monitor className="h-3 w-3" aria-hidden="true" />
                {t.common.themeSystem}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
