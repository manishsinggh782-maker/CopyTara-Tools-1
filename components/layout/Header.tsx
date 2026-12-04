'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Heart,
  Sun,
  Moon,
  Monitor,
  Globe,
  ChevronDown,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { useCopyTara } from '@/components/providers/CopyTaraProvider';
import {
  Language,
  LANGUAGE_META,
  SUPPORTED_LANGUAGES,
  getLocalizedHref,
  isValidLanguage,
} from '@/lib/i18n/languages';
import { UI_TRANSLATIONS } from '@/lib/i18n/translations';

interface HeaderProps {
  lang: Language;
  useLangPrefix?: boolean;
}

export function Header({ lang, useLangPrefix = false }: HeaderProps) {
  const { theme, resolvedTheme, setTheme, favorites, setSearchOpen, mounted } = useCopyTara();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const t = UI_TRANSLATIONS[lang];

  const [symbolsOpen, setSymbolsOpen] = useState(false);
  const [nicknamesOpen, setNicknamesOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setSymbolsOpen(false);
      setNicknamesOpen(false);
      setLangOpen(false);
      setMobileOpen(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSymbolsOpen(false);
        setNicknamesOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = LANGUAGE_META[lang].dir;
  }, [lang]);

  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);

  const stripLangFromPath = (path: string): string => {
    const parts = path.split('/').filter(Boolean);
    if (parts.length > 0 && isValidLanguage(parts[0])) {
      return parts.slice(1).join('/');
    }
    return parts.join('/');
  };

  const handleSwitchLanguage = (targetLang: Language) => {
    const currentSlug = stripLangFromPath(pathname);
    const nextUrl = getLocalizedHref(targetLang, currentSlug, targetLang !== 'en');
    setLangOpen(false);
    setMobileOpen(false);
    router.push(nextUrl);
  };

  const cycleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('system');
    else setTheme('light');
  };

  const isActive = (slug: string) => {
    const clean = stripLangFromPath(pathname);
    return clean === slug.replace(/^\/+/, '');
  };

  const symbolLinks = [
    { slug: 'heart-symbols', label: t.nav.heartSymbols },
    { slug: 'aesthetic-symbols', label: t.nav.aestheticSymbols },
    { slug: 'keyboard-symbols', label: t.nav.keyboardSymbols },
    { slug: 'arrows-signs', label: t.nav.arrowsSigns },
    { slug: 'unicode-symbols', label: t.nav.unicodeSymbols },
  ];

  const nicknameLinks = [
    { slug: 'greeting-card-maker', label: t.nav.greetingCard },
    { slug: 'email-signature-generator', label: t.nav.emailSignature },
    { slug: 'linkedin-x-formatter', label: t.nav.linkedinFormatter },
    { slug: 'discord-timestamp-generator', label: t.nav.discordTimestamp },
    { slug: 'gaming-nicknames', label: t.nav.gamingNicknames },
    { slug: 'instagram-bio-maker', label: t.nav.instagramBio },
    { slug: 'discord-name-generator', label: t.nav.discordNames },
    { slug: 'roblox-nickname-generator', label: t.nav.robloxNames },
  ];

  const ThemeIcon =
    !mounted || resolvedTheme === 'light'
      ? theme === 'system'
        ? Monitor
        : Sun
      : theme === 'system'
      ? Monitor
      : Moon;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/95"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href={href('')}
          className="shrink-0 whitespace-nowrap focus-visible:rounded-lg"
          aria-label="CopyTara Home"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-3.5 text-[13px] font-medium text-zinc-600 lg:flex xl:gap-5 xl:text-sm dark:text-zinc-300"
        >
          <Link
            href={href('')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
              isActive('') ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400' : ''
            }`}
          >
            {t.nav.home}
          </Link>

          <Link
            href={href('emojis')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
              isActive('emojis') ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400' : ''
            }`}
          >
            {t.nav.emojis}
          </Link>

          {/* Symbols Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSymbolsOpen((v) => !v);
                setNicknamesOpen(false);
                setLangOpen(false);
              }}
              aria-expanded={symbolsOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
                symbolLinks.some((s) => isActive(s.slug))
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : ''
              }`}
            >
              <span>{t.nav.symbols}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${symbolsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {symbolsOpen && (
              <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                {symbolLinks.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(item.slug)}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                      isActive(item.slug)
                        ? 'bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                        : 'text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={href('fancy-text')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
              isActive('fancy-text')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.fancyText}
          </Link>

          <Link
            href={href('case-converter')}
            className={`hidden whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 xl:inline-block dark:hover:text-white ${
              isActive('case-converter')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.caseConverter}
          </Link>

          {/* Nicknames & Bios Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNicknamesOpen((v) => !v);
                setSymbolsOpen(false);
                setLangOpen(false);
              }}
              aria-expanded={nicknamesOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
                nicknameLinks.some((s) => isActive(s.slug))
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : ''
              }`}
            >
              <span>{t.nav.nicknames}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${nicknamesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {nicknamesOpen && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                {nicknameLinks.map((item) => (
                  <Link
                    key={item.slug}
                    href={href(item.slug)}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                      isActive(item.slug)
                        ? 'bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                        : 'text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={href('kaomoji')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
              isActive('kaomoji')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.kaomoji}
          </Link>

          <Link
            href={href('invisible-text')}
            className={`hidden whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 xl:inline-block dark:hover:text-white ${
              isActive('invisible-text')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.invisibleText}
          </Link>

          <Link
            href={href('car-speed-test')}
            className={`hidden whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 xl:inline-block dark:hover:text-white ${
              isActive('car-speed-test')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.speedTest}
          </Link>

          <Link
            href={href('speaker-cleaner')}
            className={`hidden whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 2xl:inline-block dark:hover:text-white ${
              isActive('speaker-cleaner')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.speakerCleaner}
          </Link>

          <Link
            href={href('tools')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-zinc-950 dark:hover:text-white ${
              isActive('tools')
                ? 'text-indigo-600 underline decoration-2 underline-offset-4 dark:text-indigo-400'
                : ''
            }`}
          >
            {t.nav.allTools}
          </Link>
        </nav>

        {/* Zone 3: Utility Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            aria-label={`${t.nav.search} (Ctrl+K)`}
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.search}</span>
            <kbd className="hidden rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-mono text-zinc-500 xl:inline-block dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <Link
            href={href('favorites')}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            aria-label={t.nav.favorites}
          >
            <Heart
              className={`h-4 w-4 shrink-0 ${
                mounted && favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''
              }`}
              aria-hidden="true"
            />
            {mounted && favorites.length > 0 && (
              <span className="tabular-nums font-semibold">{favorites.length}</span>
            )}
          </Link>

          {/* Language Selector */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setLangOpen((v) => !v);
                setSymbolsOpen(false);
                setNicknamesOpen(false);
              }}
              aria-expanded={langOpen}
              aria-label={t.common.language}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium uppercase text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{lang}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
                {SUPPORTED_LANGUAGES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleSwitchLanguage(code)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
                      lang === code
                        ? 'bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400'
                        : 'text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    <span>{LANGUAGE_META[code].nativeName}</span>
                    <span className="text-xs uppercase text-zinc-400">{code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={cycleTheme}
            aria-label={`Theme: ${theme}. Click to switch.`}
            title={`Theme: ${theme}`}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
          >
            <ThemeIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden capitalize xl:inline">{mounted ? theme : 'theme'}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 lg:hidden dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link href={href('')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.home}
            </Link>
            <Link href={href('emojis')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.emojis}
            </Link>
            <Link href={href('heart-symbols')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.heartSymbols}
            </Link>
            <Link href={href('aesthetic-symbols')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.aestheticSymbols}
            </Link>
            <Link href={href('fancy-text')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.fancyText}
            </Link>
            <Link href={href('gaming-nicknames')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.gamingNicknames}
            </Link>
            <Link href={href('kaomoji')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.kaomoji}
            </Link>
            <Link href={href('invisible-text')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.invisibleText}
            </Link>
            <Link href={href('arrows-signs')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.arrowsSigns}
            </Link>
            <Link href={href('unicode-symbols')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.unicodeSymbols}
            </Link>
            <Link href={href('keyboard-symbols')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.keyboardSymbols}
            </Link>
            <Link href={href('case-converter')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.caseConverter}
            </Link>
            <Link href={href('instagram-bio-maker')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.instagramBio}
            </Link>
            <Link href={href('greeting-card-maker')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.greetingCard}
            </Link>
            <Link href={href('discord-name-generator')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.discordNames}
            </Link>
            <Link href={href('roblox-nickname-generator')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.robloxNames}
            </Link>
            <Link href={href('car-speed-test')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.speedTest}
            </Link>
            <Link href={href('speaker-cleaner')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.speakerCleaner}
            </Link>
            <Link href={href('ai-privacy-scrubber')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.privacyScrubber}
            </Link>
            <Link href={href('discord-timestamp-generator')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.discordTimestamp}
            </Link>
            <Link href={href('linkedin-x-formatter')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.linkedinFormatter}
            </Link>
            <Link href={href('email-signature-generator')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.emailSignature}
            </Link>
            <Link href={href('mic-webcam-tester')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.micWebcamTest}
            </Link>
            <Link href={href('dead-pixel-screen-test')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.deadPixelTest}
            </Link>
            <Link href={href('keyboard-tester')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.keyboardTester}
            </Link>
            <Link href={href('favorites')} className="rounded-lg px-3 py-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-900">
              {t.nav.favorites}
            </Link>
            <Link href={href('tools')} className="rounded-lg px-3 py-2.5 font-semibold text-indigo-600 dark:text-indigo-400">
              {t.nav.allTools}
            </Link>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
            <span className="text-xs font-medium text-zinc-500">{t.common.language}:</span>
            {SUPPORTED_LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSwitchLanguage(code)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium ${
                  lang === code
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {LANGUAGE_META[code].nativeName}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
