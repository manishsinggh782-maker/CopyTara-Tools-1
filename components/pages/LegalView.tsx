import React from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';
import { Language, getLocalizedHref } from '@/lib/i18n/languages';
import { LEGAL_HEADINGS } from '@/lib/i18n/pageCopy';

type LegalDocType = 'privacy-policy' | 'terms' | 'disclaimer' | 'accessibility';

interface LegalViewProps {
  type: LegalDocType;
  lang: Language;
  useLangPrefix?: boolean;
}

export function LegalView({ type, lang, useLangPrefix = false }: LegalViewProps) {
  const href = (slug: string = '') => getLocalizedHref(lang, slug, useLangPrefix);
  const headings = LEGAL_HEADINGS[lang] ?? LEGAL_HEADINGS.en;

  if (type === 'privacy-policy') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.privacyTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Last updated: 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain})
          </p>
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[0]}</h2>
            <p className="mt-2">
              CopyTara processes text transformations, emoji lookups, greeting card rendering, photo cropping/filtering, voice recording previews, nickname generation, and bio formatting 100% locally inside your web browser. Uploaded photos, microphone recordings, audio files, card projects, and text you enter into our tools are never uploaded to CopyTara servers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[1]}</h2>
            <p className="mt-2">
              To remember your theme preference, Favorites, Recently Used items, Recent Searches, greeting card drafts (via IndexedDB), and Virtual Car Speed Simulator scores across browser sessions, CopyTara stores data locally on your device. You can clear this data anytime via the Studio Drafts tab, Favorites/History pages, or your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[2]}</h2>
            <p className="mt-2">
              Standard web hosting servers may temporarily process technical request metadata such as IP address, browser type, and requested URL for security and reliability. If Google Analytics or Google AdSense is enabled by the site owner, third-party vendors including Google may use cookies or similar technologies to measure traffic and serve relevant ads based on prior visits.
            </p>
            <p className="mt-2">
              Visitors can manage cookie preferences in their browser settings or review Google&apos;s advertising privacy controls.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[3]}</h2>
            <p className="mt-2">
              CopyTara links to parent brand {SITE_CONFIG.parentBrand} and may include third-party service integrations configured by the owner. External sites operate under their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[4]}</h2>
            <p className="mt-2">
              Because CopyTara does not require user accounts or maintain personal profiles on its servers, personal tool inputs are not retained centrally. Where applicable under regional privacy laws (such as GDPR or CCPA), you may contact us regarding privacy questions or data inquiries.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.privacySections[5]}</h2>
            <p className="mt-2">
              Owner privacy contact placeholder: <span className="font-mono">{SITE_CONFIG.privacyEmail}</span> or visit our{' '}
              <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Contact Page
              </Link>.
            </p>
          </section>
        </div>
      </article>
    );
  }

  if (type === 'terms') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.termsTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            Last updated: 2026 · {SITE_CONFIG.name} ({SITE_CONFIG.domain})
          </p>
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.termsSections[0]}</h2>
            <p className="mt-2">
              You agree to use CopyTara lawfully and responsibly. You must not use generated text, invisible characters, or nicknames to harass others, impersonate individuals, distribute spam, or bypass platform safety systems.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.termsSections[1]}</h2>
            <p className="mt-2">
              CopyTara&apos;s interface, code, brand mark, and original documentation belong to {SITE_CONFIG.name} / {SITE_CONFIG.parentBrand}. Standard Unicode characters and emojis belong to the Unicode Standard / respective platform font vendors. You are responsible for how you use generated text or names on external platforms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.termsSections[2]}</h2>
            <p className="mt-2">
              Tools are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without guarantees of uninterrupted uptime, universal font rendering, or username availability on third-party games or social networks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.termsSections[3]}</h2>
            <p className="mt-2">
              To the maximum extent permitted by law, {SITE_CONFIG.name} and {SITE_CONFIG.parentBrand} are not liable for any indirect or incidental damages arising from your use of these browser utilities or external platforms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.termsSections[4]}</h2>
            <p className="mt-2">
              We may update these terms as tools evolve. Questions can be directed to{' '}
              <span className="font-mono">{SITE_CONFIG.contactEmail}</span> or via{' '}
              <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                Contact
              </Link>.
            </p>
          </section>
        </div>
      </article>
    );
  }

  if (type === 'disclaimer') {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
            {headings.disclaimerTitle}
          </h1>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            {headings.disclaimerSubtitle}
          </p>
        </header>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.disclaimerSections[0]}</h2>
            <p className="mt-2">
              All tools on CopyTara are provided for informational, creative, and entertainment purposes without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.disclaimerSections[1]}</h2>
            <p className="mt-2">
              How emojis, hearts, fancy fonts, and invisible Unicode characters appear or behave depends on your operating system, browser, installed fonts, and the rules of third-party platforms, which may change at any time.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.disclaimerSections[2]}</h2>
            <p className="mt-2">
              CopyTara does not check live player databases and does not guarantee that any generated nickname, display name, or handle is available or permitted by any game or social service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.disclaimerSections[3]}</h2>
            <p className="mt-2">
              The Virtual Car Speed Test is purely a browser entertainment simulation. It does not measure real vehicle speed, never accesses GPS or hardware sensors, and must never be used while driving or operating any vehicle.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.disclaimerSections[4]}</h2>
            <p className="mt-2">
              CopyTara is an independent utility under PDFTara and has no affiliation, endorsement, or sponsorship with Instagram, Meta, Discord, Roblox, Free Fire (Garena), PUBG, BGMI, Minecraft, Fortnite, or Valorant unless explicitly stated. All trademarks belong to their respective owners.
            </p>
          </section>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="border-b border-zinc-200 pb-6 dark:border-zinc-800">
        <h1 className="font-display text-3xl font-bold text-zinc-950 sm:text-4xl dark:text-white">
          {headings.accessibilityTitle}
        </h1>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          {headings.accessibilitySubtitle}
        </p>
      </header>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.accessibilitySections[0]}</h2>
          <p className="mt-2">
            Every navigation link, dropdown, filter tab, copy button, and interactive control supports full keyboard navigation. Use <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Ctrl/Cmd + K</kbd> to open global search, arrow keys to navigate results, <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Enter</kbd> to select, and <kbd className="rounded border px-1.5 py-0.5 font-mono text-xs">Esc</kbd> to close modals.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.accessibilitySections[1]}</h2>
          <p className="mt-2">
            CopyTara uses semantic HTML landmarks, descriptive button labels, ARIA live toast announcements when items are copied, and visible focus outlines across light and dark themes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.accessibilitySections[2]}</h2>
          <p className="mt-2">
            Colors are tuned for accessible contrast in both Light and Dark modes, layouts adapt cleanly when browser text size is zoomed, and transitions respect the <code className="font-mono text-xs">prefers-reduced-motion</code> operating system setting.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{headings.accessibilitySections[3]}</h2>
          <p className="mt-2">
            If you encounter an accessibility barrier on any page, please contact{' '}
            <span className="font-mono">{SITE_CONFIG.contactEmail}</span> or reach out via our{' '}
            <Link href={href('contact')} className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
              Contact Page
            </Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
