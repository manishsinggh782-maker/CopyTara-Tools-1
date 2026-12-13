import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CopyTaraProvider } from '@/components/providers/CopyTaraProvider';
import { GoogleAnalyticsTracker } from '@/components/analytics/GoogleAnalyticsTracker';
import { SITE_CONFIG } from '@/lib/config/site';
import { ADS_CONFIG } from '@/lib/config/ads';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  weight: ['500', '600', '700'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFB' },
    { media: '(prefers-color-scheme: dark)', color: '#09090B' },
  ],
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'CopyTara – Free Emojis, Symbols, Fancy Text & Case Converter',
    template: '%s',
  },
  description:
    'Copy free emojis, heart symbols, em dash (—), degree (°), trademark (™), fancy text, kaomoji, gaming names, and convert text case online with no sign-up.',
  applicationName: SITE_CONFIG.name,
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'copy and paste symbols',
    'free emojis copy paste',
    'fancy text generator',
    'heart symbols',
    'em dash copy paste',
    'degree symbol copy paste',
    'case converter online',
    'gaming nickname generator',
    'kaomoji copy paste',
    'instagram bio maker',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    title: 'CopyTara – Free Emojis, Symbols, Fancy Text & Case Converter',
    description:
      'Copy free emojis, heart symbols, em dash (—), degree (°), trademark (™), fancy text, kaomoji, gaming names, and convert text case online with no sign-up.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1376,
        height: 768,
        alt: 'CopyTara – Free Online Copy-Paste Symbols, Emojis & Text Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CopyTara – Free Emojis, Symbols, Fancy Text & Case Converter',
    description:
      'Copy free emojis, heart symbols, em dash (—), degree (°), trademark (™), fancy text, kaomoji, gaming names, and convert text case online with no sign-up.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
        },
      }
    : {}),
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('copytara-theme')||'system';var m=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||(t==='system'&&m)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {ADS_CONFIG.enabled && ADS_CONFIG.autoAds && ADS_CONFIG.publisherId && (
          <meta name="google-adsense-account" content={ADS_CONFIG.publisherId} />
        )}
      </head>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        <CopyTaraProvider>{children}</CopyTaraProvider>
        <GoogleAnalyticsTracker />
        {ADS_CONFIG.enabled && ADS_CONFIG.publisherId && (
          <Script
            id="google-adsense-auto-ads"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CONFIG.publisherId}`}
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}
