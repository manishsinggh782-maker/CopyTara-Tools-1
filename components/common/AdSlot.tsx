'use client';

import React, { useEffect, useRef } from 'react';
import { ADS_CONFIG } from '@/lib/config/ads';

export type AdSlotVariant = 'leaderboard' | 'in-content' | 'footer';

interface AdSlotProps {
  placement: string;
  slotId?: string;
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

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

/**
 * Policy-compliant Google AdSense container.
 * When Google Auto Ads is active without explicit manual slot IDs, returns null so
 * Google Auto Ads places and optimizes ads cleanly without empty containers.
 */
export function AdSlot({
  placement,
  slotId,
  variant = 'in-content',
  className = '',
}: AdSlotProps) {
  const pushedRef = useRef(false);
  const resolvedSlot = slotId?.trim() || '';

  useEffect(() => {
    if (!ADS_CONFIG.enabled || !ADS_CONFIG.publisherId || !resolvedSlot || pushedRef.current) {
      return;
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ad blocker or already initialized
    }
  }, [resolvedSlot]);

  if (!ADS_CONFIG.showPlaceholders && (!ADS_CONFIG.enabled || !resolvedSlot)) {
    return null;
  }

  const meta = VARIANT_META[variant];

  return (
    <aside
      aria-label="Advertisement"
      data-ad-placement={placement}
      className={`my-7 flex w-full flex-col items-center justify-center rounded-2xl bg-zinc-50/70 px-4 py-4 text-center dark:bg-zinc-900/40 ${meta.minHeight} ${className}`}
    >
      <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
        Advertisement
      </span>

      {ADS_CONFIG.enabled && ADS_CONFIG.publisherId && resolvedSlot ? (
        <div className="w-full">
          <ins
            className="adsbygoogle block"
            style={{ display: 'block' }}
            data-ad-client={ADS_CONFIG.publisherId}
            data-ad-slot={resolvedSlot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : (
        <div className="mt-1 space-y-1">
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Google AdSense Ad Space
          </p>
          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {meta.label} · {placement}
          </p>
        </div>
      )}
    </aside>
  );
}
