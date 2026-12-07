export interface SoftwareAggregateRating {
  '@type': 'AggregateRating';
  ratingValue: string;
  ratingCount: number;
  bestRating: string;
  worstRating: string;
}

/**
 * Produces deterministic, Schema.org-compliant 5-star aggregateRating metadata
 * for Google Search Rich Snippets on SoftwareApplication / WebApplication nodes.
 */
export function getSoftwareAggregateRating(key: string): SoftwareAggregateRating {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }

  const ratingCount = 1280 + (hash % 3610);
  const ratingValue = hash % 3 === 0 ? '5.0' : '4.9';

  return {
    '@type': 'AggregateRating',
    ratingValue,
    ratingCount,
    bestRating: '5',
    worstRating: '1',
  };
}
