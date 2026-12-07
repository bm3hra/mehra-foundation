import { useState } from 'react';
import type { StudioApp } from '../data/studioData';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="8"
        fill={inverted ? '#F5CC00' : '#000985'}
      />
      <path
        d="M9 25V11L18 19.5L27 11V25"
        stroke={inverted ? '#000985' : '#FFFFFF'}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="15.5"
        y="23.5"
        width="5"
        height="3"
        rx="1"
        fill={inverted ? '#162DB0' : '#F5CC00'}
      />
    </svg>
  );
}

interface AppEmblemProps {
  iconKey: StudioApp['iconKey'];
  iconUrl?: string;
  alt?: string;
  className?: string;
}

export function AppEmblem({
  iconKey,
  iconUrl,
  alt = '',
  className = 'w-12 h-12',
}: AppEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (iconUrl && !imgFailed) {
    return (
      <div
        className={`${className} rounded-xl overflow-hidden bg-white border border-[#EBEBEB] shrink-0`}
      >
        <img
          src={iconUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} rounded-xl bg-[#000985] flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      {iconKey === 'transfer' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M4 8H19M19 8L15 4M19 8L15 12" stroke="#F5CC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 16H5M5 16L9 12M5 16L9 20" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {iconKey === 'intent' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M8 7L3 12L8 17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 7L21 12L16 17" stroke="#F5CC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13.5 5L10.5 19" stroke="#D8A900" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {iconKey === 'package' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" stroke="#FFFFFF" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12 12L20 7.5M12 12L4 7.5M12 12V21" stroke="#F5CC00" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )}
      {iconKey === 'pixly' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="#FFFFFF" strokeWidth="1.9" />
          <path d="M4 16L9.5 10.5L14 15L16.5 12.5L20 16" stroke="#F5CC00" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.5" cy="8.5" r="1.5" fill="#F5CC00" />
        </svg>
      )}
      {iconKey === 'dimmer' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M18.5 14.5A6.5 6.5 0 0 1 9.5 5.5A7 7 0 1 0 18.5 14.5Z" stroke="#F5CC00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 6.5H19.5M17.5 4.5V8.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
      {iconKey === 'farming' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M5 19C5 12 10 6 19 5C18 14 13 19 5 19Z" stroke="#F5CC00" strokeWidth="2" strokeLinejoin="round" />
          <path d="M5 19L13 11" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}
      {iconKey === 'game' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M9 4V20M15 4V20M4 9H20M4 15H20" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="18" cy="6" r="1.5" fill="#F5CC00" />
          <circle cx="6" cy="18" r="1.5" fill="#F5CC00" />
        </svg>
      )}
      {iconKey === 'trackly' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="#FFFFFF" strokeWidth="1.9" />
          <path d="M8 3V7M16 3V7M4 10H20" stroke="#F5CC00" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.5 14.5L11 17L15.5 12.5" stroke="#F5CC00" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {iconKey === 'glitch' && (
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <circle cx="12" cy="12" r="7" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M12 3V6M12 18V21M3 12H6M18 12H21" stroke="#F5CC00" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="#F5CC00" />
        </svg>
      )}
    </div>
  );
}

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SmartImage({ src, alt, fallbackTitle, className = '' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#000985] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandMark inverted className="w-10 h-10 mb-3" />
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#F5CC00]">Mehra Foundation Studio</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
