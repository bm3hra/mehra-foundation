import { ArrowRight, ExternalLink } from 'lucide-react';
import {
  HERO_VISUAL,
  STUDIO_CONTACT,
  STUDIO_METRICS,
  pickText,
  type LanguageMode,
} from '../data/studioData';
import { SmartImage } from './BrandVisuals';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeroSectionProps {
  lang: LanguageMode;
  onLangChange: (lang: LanguageMode) => void;
  onCommissionClick: () => void;
}

export function HeroSection({ lang, onLangChange, onCommissionClick }: HeroSectionProps) {
  const isHi = lang === 'hi';

  return (
    <section
      id="top"
      className="relative overflow-hidden text-white"
      style={{
        background:
          'radial-gradient(circle at 82% 16%, #162DB0 0%, #000985 48%, #00065E 100%)',
      }}
    >
      {/* Subtle Architectural Blue & Gold Geometric SVG Backdrop */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="hero-gold-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5CC00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#162DB0" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <circle cx="1180" cy="140" r="320" stroke="url(#hero-gold-arc)" strokeWidth="1.2" />
        <circle cx="1180" cy="140" r="210" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="6 6" />
        <circle cx="140" cy="640" r="240" stroke="#D8A900" strokeOpacity="0.16" strokeWidth="1.2" />
        <path
          d="M0 180H1440M0 360H1440M0 540H1440M360 0V760M720 0V760M1080 0V760"
          stroke="#FFFFFF"
          strokeOpacity="0.04"
          strokeWidth="1"
        />
      </svg>

      {/* Ambient Warm Gold Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[14%] w-96 h-96 rounded-full bg-[#F5CC00]/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-16 lg:pt-14 lg:pb-20">
        {/* Top Utility Strip inside Hero: Developer Console Reference + Language Switch */}
        <div className="mb-10 pb-5 border-b border-white/14 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/85">
            <span className="font-semibold text-[#F5CC00]">
              {isHi ? 'आधिकारिक Google Play डेवलपर' : 'Official Google Play Developer'}
            </span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span className="font-mono text-white/90">ID {STUDIO_CONTACT.developerId}</span>
            <span aria-hidden="true" className="text-white/35 hidden sm:inline">·</span>
            <span className="hidden sm:inline text-white/75">
              {isHi ? 'अंग्रेज़ी और हिन्दी विवरण उपलब्ध' : 'Full English & Hindi App Details'}
            </span>
          </div>

          <LanguageSwitcher lang={lang} onChange={onLangChange} variant="dark" />
        </div>

        {/* 2-Column Stretched Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#F5CC00]">
                <span>{isHi ? 'We Build For: Android · iOS · Unity' : 'We Build For: Android · iOS · Unity'}</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span className="text-white/85">
                  {isHi
                    ? 'ऐप, वेबसाइट व गेम्स · ₹11,000/- से शुरू'
                    : 'Apps, Websites & Games · Starting ₹11,000/-'}
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4.1vw,3.65rem)] font-bold leading-[1.09] tracking-tight text-white max-w-xl">
                {isHi ? (
                  <>
                    तेज़, सुरक्षित और{' '}
                    <span className="text-[#F5CC00]">प्राइवेसी-फर्स्ट</span> Android ऐप्स और गेम्स।
                  </>
                ) : (
                  <>
                    Lightweight Android software built for{' '}
                    <span className="text-[#F5CC00]">speed and privacy</span>.
                  </>
                )}
              </h1>

              <p className="mt-6 text-base lg:text-[17px] leading-[1.68] text-white/86 max-w-xl tracking-[0.008em]">
                {isHi
                  ? 'मेहरा फाउंडेशन उपयोगी Android यूटिलिटी, डेवलपर डीबगिंग टूल्स, पर्सनल लाइफ ट्रैकर, कृषि गाइड और AR/कैज़ुअल गेम्स बनाता व Google Play पर प्रकाशित करता है।'
                  : 'Mehra Foundation designs, publishes, and licenses focused Android utilities, developer debugging tools, personal life trackers, agricultural guides, and AR/casual games on Google Play.'}
              </p>

              {lang === 'both' && (
                <p className="mt-3 text-sm leading-relaxed text-[#F5CC00]/95 max-w-xl">
                  मेहरा फाउंडेशन के सभी 10 Google Play ऐप्स और गेम्स की संपूर्ण जानकारी अंग्रेज़ी और हिन्दी में नीचे देखें।
                </p>
              )}

              {/* Single Dominant Primary CTA + Quiet Secondary Link */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="#apps"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] text-sm font-bold shadow-[0_12px_28px_-10px_rgba(245,204,0,0.6)] hover:brightness-105 active:translate-y-px transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{isHi ? 'सभी 10 Play Store ऐप्स देखें' : 'Explore All 10 Play Store Apps'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onCommissionClick}
                  className="inline-flex items-center gap-2 py-2.5 text-sm font-medium text-white hover:text-[#F5CC00] border-b border-[#F5CC00]/75 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{isHi ? 'कस्टम ऐप या सोर्स कोड बनवाएं' : 'Commission a Build or Codebase'}</span>
                </button>
              </div>
            </div>

            {/* Quiet Studio Trust Footer inside Hero Left */}
            <div className="mt-10 pt-6 border-t border-white/14 flex flex-wrap items-center justify-between gap-4 text-xs text-white/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-white/95">mehrafoundation.web.app</span>
                <span aria-hidden="true" className="text-white/35">·</span>
                <a
                  href={STUDIO_CONTACT.marketingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5CC00] hover:text-[#FFE047] font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{isHi ? 'मार्केटिंग पोर्टल' : 'Marketing Hub'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <a
                href={STUDIO_CONTACT.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5CC00] hover:text-[#FFE047] font-semibold transition-colors whitespace-nowrap"
              >
                <span>{isHi ? 'Google Play डेवलपर पेज' : 'Google Play Developer Page'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Visual Carrier (16:9 Architectural Frame, Stretched to Match) */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[430px] rounded-2xl overflow-hidden ring-1 ring-[#F5CC00]/35 bg-[#00065E] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.55)]">
              <SmartImage
                src={HERO_VISUAL}
                alt="Mehra Foundation Android applications displayed on modern smartphones in deep royal navy and burnished gold interfaces"
                fallbackTitle="Mehra Foundation Mobile Studio"
                className="w-full h-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#00065E]/95 via-[#000985]/55 to-transparent"
                aria-hidden="true"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[#F5CC00]/75 rounded-tr-sm"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#F5CC00]">
                    {isHi
                      ? 'We Build For: Android · iOS · Unity · वेबसाइट डेवलपमेंट'
                      : 'We Build For: Android · iOS · Unity · Web Engineering'}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    {isHi
                      ? 'रेडी-टू-पब्लिश ऐप, ऐप पब्लिशिंग सेवा और गेम्स — ₹11,000/- से शुरू'
                      : 'Ready-to-Publish Apps, App Publishing Service & Games — Starting ₹11,000/-'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Proof Strip directly below the split */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STUDIO_METRICS.map((metric) => (
            <div
              key={metric.label.en}
              className="rounded-xl bg-white/[0.06] border border-white/12 hover:border-[#F5CC00]/45 transition-colors p-5 space-y-1.5 backdrop-blur-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-3xl font-bold tracking-tight text-[#F5CC00] tabular-nums">
                  {metric.value}
                </span>
                <span
                  aria-hidden="true"
                  className="h-0.5 w-8 bg-gradient-to-r from-[#F5CC00] to-transparent rounded-full"
                />
              </div>
              <div className="text-sm font-semibold text-white">
                {pickText(metric.label, lang)}
              </div>
              <p className="text-xs leading-relaxed text-white/75">
                {pickText(metric.detail, lang)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
