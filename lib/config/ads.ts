/**
 * Google AdSense Auto Ads Configuration
 *
 * Uses NEXT_PUBLIC_ADSENSE_CLIENT_ID when provided via environment variables,
 * and defaults to the site's active AdSense Publisher ID.
 */
const DEFAULT_ADSENSE_PUBLISHER_ID = 'ca-pub-4129411618696895';

const publisherId =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || DEFAULT_ADSENSE_PUBLISHER_ID;

export const ADS_CONFIG = {
  enabled: Boolean(publisherId),
  autoAds: true,
  publisherId,
  // Keep false so empty placeholder containers never render without live slot IDs
  showPlaceholders: false,
} as const;
