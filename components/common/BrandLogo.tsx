import React from 'react';

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({ className = '', showWordmark = true }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 rounded-lg shadow-xs"
      >
        <defs>
          <linearGradient id="ct-logo-bg" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="55%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#ct-logo-bg)" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="14.5"
          stroke="#6366F1"
          strokeOpacity="0.4"
          strokeWidth="2"
        />
        <rect
          x="12"
          y="21"
          width="24"
          height="30"
          rx="6"
          fill="#4338CA"
          fillOpacity="0.35"
          stroke="#A5B4FC"
          strokeWidth="3.5"
        />
        <rect x="23" y="12" width="29" height="34" rx="6.5" fill="#FFFFFF" />
        <path
          d="M37.5 19L40.1 26.4L47.5 29L40.1 31.6L37.5 39L34.9 31.6L27.5 29L34.9 26.4L37.5 19Z"
          fill="#4F46E5"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
          Copy<span className="text-indigo-600 dark:text-indigo-400">Tara</span>
        </span>
      )}
    </span>
  );
}
