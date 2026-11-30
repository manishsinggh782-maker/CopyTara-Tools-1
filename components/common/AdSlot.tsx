'use client';

import React from 'react';
import { ADS_CONFIG } from '@/lib/config/ads';

export type AdSlotVariant = 'leaderboard' | 'in-content' | 'footer';

interface AdSlotProps {
  placement: string;
  variant?: AdSlotVariant;
  className?: string;
}

const VARIANT_META: Record<AdSlotVariant, { label: string; minHeight: string }> = {
  leaderboard: {
    label: 'Responsive Display Banner (728×90 / Mobile 320×100)',
    minHeight: 'min-h-[100px]',
  },
  'in-content': {
    label: 'Responsive In-Content Ad Unit (Auto / 336×280)',
    minHeight: 'min-h-[124px]',
  },
  footer: {
    label: 'Responsive Multiplex / Banner Ad Unit',
    minHeight: 'min-h-[104px]',
  },
};

/**
 * Policy-compliant Google AdSense container.
 * Placed strictly outside interactive grids and away from primary copy buttons.
 */
export function AdSlot({
  placement,
  variant = 'in-content',
  className = '',
}: AdSlotProps) {
  if (!ADS_CONFIG.enabled && !ADS_CONFIG.showPlaceholders) {
    return null;
  }

  const meta = VARIANT_META[variant];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className={`my-7 flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/90 px-4 py-5 text-center dark:border-zinc-700/80 dark:bg-zinc-900/50 ${meta.minHeight} ${className}`}
    >
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        <span className="rounded border border-zinc-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
          AD
        </span>
        <span>Advertisement · Google AdSense Slot</span>
      </div>

      {ADS_CONFIG.enabled && ADS_CONFIG.publisherId ? (
        <div className="mt-2 w-full">
          <ins
            className="adsbygoogle block"
            style={{ display: 'block' }}
            data-ad-client={ADS_CONFIG.publisherId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="mt-2 space-y-1">
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Google AdSense Ad Space — Ads will appear here
          </p>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {meta.label} · {placement}
          </p>
        </div>
      )}
    </aside>
  );
}
