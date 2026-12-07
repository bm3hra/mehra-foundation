import { useState } from 'react';
import type { StudioApp } from '../data/studioData';

interface AppGraphicBannerProps {
  app: StudioApp;
  className?: string;
}

export function AppGraphicBanner({ app, className = 'aspect-[4/3]' }: AppGraphicBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isPro = app.id.includes('pro');

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{
        background: isPro
          ? 'radial-gradient(circle at 25% 20%, #D8A900 0%, #000985 52%, #00065E 100%)'
          : 'radial-gradient(circle at 80% 18%, #162DB0 0%, #000985 58%, #00065E 100%)',
      }}
    >
      {/* Bespoke Domain Geometric SVG Background Pattern */}
      <svg
        viewBox="0 0 400 300"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
      >
        <defs>
          <linearGradient id={`gold-line-${app.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5CC00" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D8A900" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/* Subtle Architectural Grid Lines */}
        <path
          d="M0 75H400M0 150H400M0 225H400M100 0V300M200 0V300M300 0V300"
          stroke="#FFFFFF"
          strokeOpacity="0.08"
          strokeWidth="1"
        />

        {/* Domain-Specific Geometric Motif */}
        {app.iconKey === 'package' && (
          <>
            <path
              d="M36 60H115L140 85V130M364 240H285L260 215V170M45 235H120L148 205M355 65H280L252 95"
              stroke={`url(#gold-line-${app.id})`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="36" cy="60" r="4" fill="#F5CC00" />
            <circle cx="364" cy="240" r="4" fill="#F5CC00" />
            <circle cx="45" cy="235" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
            <circle cx="355" cy="65" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
            <rect
              x="122"
              y="72"
              width="156"
              height="156"
              rx="28"
              stroke="#F5CC00"
              strokeOpacity="0.32"
              strokeDasharray="6 6"
              strokeWidth="1.4"
            />
          </>
        )}

        {app.iconKey === 'farming' && (
          <>
            <circle
              cx="200"
              cy="150"
              r="108"
              stroke={`url(#gold-line-${app.id})`}
              strokeWidth="1.5"
            />
            <circle
              cx="200"
              cy="150"
              r="76"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeDasharray="5 5"
              strokeWidth="1.2"
            />
            <path
              d="M40 245C110 190 290 190 360 245"
              stroke="#F5CC00"
              strokeOpacity="0.45"
              strokeWidth="1.6"
            />
            <path
              d="M65 55C120 90 280 90 335 55"
              stroke="#FFFFFF"
              strokeOpacity="0.2"
              strokeWidth="1.2"
            />
          </>
        )}

        {app.iconKey === 'dimmer' && (
          <>
            <circle cx="200" cy="150" r="118" stroke="#F5CC00" strokeOpacity="0.22" strokeWidth="1.4" />
            <circle cx="200" cy="150" r="88" stroke={`url(#gold-line-${app.id})`} strokeWidth="2" />
            <circle cx="200" cy="150" r="62" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1" />
            <path
              d="M118 150A82 82 0 0 1 282 150"
              stroke="#F5CC00"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        )}

        {app.iconKey === 'game' && (
          <>
            <path
              d="M145 45V255M255 45V255M70 105H330M70 195H330"
              stroke={`url(#gold-line-${app.id})`}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="108" cy="75" r="14" stroke="#F5CC00" strokeOpacity="0.55" strokeWidth="1.8" />
            <path
              d="M280 212L304 236M304 212L280 236"
              stroke="#F5CC00"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      {/* Soft Luminous Gold Ambient Glow Behind Icon */}
      <div
        aria-hidden="true"
        className="absolute w-36 h-36 rounded-full bg-[#F5CC00]/22 blur-2xl pointer-events-none"
      />

      {/* Centered Framed Play Console Icon Showcase */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="p-2 rounded-[26px] bg-white/12 backdrop-blur-sm ring-1 ring-[#F5CC00]/55 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.55)] group-hover:scale-105 transition-transform duration-300">
          <div className="w-24 h-24 rounded-[20px] overflow-hidden bg-white shadow-inner">
            {!imgFailed ? (
              <img
                src={app.iconUrl}
                alt={`${app.name.en} Play Store icon`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-[#000985] flex items-center justify-center font-display text-2xl font-bold text-[#F5CC00]">
                {app.name.en.slice(0, 2)}
              </div>
            )}
          </div>
        </div>

        {/* Crisp Technical Footer Tagline inside Banner */}
        <div className="mt-4 px-3 py-1 rounded-md bg-[#00065E]/70 border border-white/15 backdrop-blur-xs text-[11px] font-mono text-[#F5CC00] tracking-tight">
          {app.packageId}
        </div>
      </div>

      {/* Subtle Corner Accent Bars */}
      <div
        aria-hidden="true"
        className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#F5CC00]/55 rounded-tl-sm"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#F5CC00]/55 rounded-br-sm"
      />
    </div>
  );
}
