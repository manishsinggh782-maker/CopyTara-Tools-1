'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GreetingOccasionId, GreetingStickerId } from '@/data/greetingCards';
import {
  drawFestivalCenterpiece,
  getFestivalHeadline,
} from '@/lib/generators/festivalEmblemCanvas';

interface FestivalCenterpieceProps {
  occasion: GreetingOccasionId;
  sticker: GreetingStickerId;
  accentHex: string;
  accentTextClass: string;
  compact?: boolean;
  showEmblem?: boolean;
}

export function FestivalCenterpiece({
  occasion,
  sticker,
  accentHex,
  accentTextClass,
  compact = false,
  showEmblem = true,
}: FestivalCenterpieceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();
  const headline = getFestivalHeadline(occasion);
  const displaySize = compact ? 76 : 112;

  useEffect(() => {
    if (!showEmblem) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(displaySize * dpr);
    canvas.height = Math.round(displaySize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = prefersReduced ? 0.6 : (now - start) / 1000;
      ctx.clearRect(0, 0, displaySize, displaySize);
      drawFestivalCenterpiece(
        ctx,
        displaySize / 2,
        displaySize * 0.56,
        displaySize * 0.9,
        occasion,
        sticker,
        elapsed,
        accentHex
      );
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [occasion, sticker, accentHex, displaySize, prefersReduced, showEmblem]);

  return (
    <div className="relative z-10 mt-2 flex w-full flex-col items-center justify-center">
      {showEmblem && (
        <div
          className="relative flex items-center justify-center"
          style={{ width: displaySize, height: displaySize }}
          aria-hidden="true"
        >
          <canvas
            ref={canvasRef}
            style={{ width: displaySize, height: displaySize }}
            className="pointer-events-none block"
          />
        </div>
      )}

      {/* Animated Festive Headline Banner */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.96 }}
        animate={
          prefersReduced
            ? { opacity: 1 }
            : {
                opacity: 1,
                y: 0,
                scale: [1, 1.025, 1],
              }
        }
        transition={{
          opacity: { duration: 0.35 },
          y: { duration: 0.35 },
          scale: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className={`relative overflow-hidden rounded-full px-4 py-1 text-center text-sm font-extrabold tracking-wide shadow-xs sm:text-base ${accentTextClass}`}
        style={{
          background: `linear-gradient(120deg, ${accentHex}1F 0%, ${accentHex}38 50%, ${accentHex}1F 100%)`,
          border: `1px solid ${accentHex}44`,
        }}
      >
        {/* Soft moving light sweep across festival headline */}
        {!prefersReduced && (
          <motion.span
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 1.1, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        )}
        <span className="relative z-10">{headline}</span>
      </motion.div>
    </div>
  );
}
