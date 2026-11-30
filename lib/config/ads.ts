/**
 * Google AdSense Auto Ads Configuration
 *
 * Add NEXT_PUBLIC_ADSENSE_CLIENT_ID (e.g. "ca-pub-XXXXXXXXXXXXXXXX")
 * to your Vercel Environment Variables once your domain is approved.
 * CopyTara automatically injects the Auto Ads script and verification meta tag.
 */
const publisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() ?? '';

export const ADS_CONFIG = {
  enabled: Boolean(publisherId),
  autoAds: true,
  publisherId,
  // Keep false in production & during AdSense review so Google never sees empty ad boxes
  showPlaceholders: false,
} as const;
