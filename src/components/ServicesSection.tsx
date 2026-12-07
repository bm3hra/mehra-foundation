import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Megaphone,
  MessageCircle,
  Rocket,
  Smartphone,
} from 'lucide-react';
import {
  ENGAGEMENT_TIERS,
  READY_TO_PUBLISH_PACKAGE,
  STUDIO_CONTACT,
  STUDIO_SERVICES,
  getWhatsAppUrl,
  pickText,
  type EngagementTier,
  type LanguageMode,
} from '../data/studioData';

interface ServicesSectionProps {
  lang: LanguageMode;
  onSelectTier: (tier: EngagementTier) => void;
}

export function ServicesSection({ lang, onSelectTier }: ServicesSectionProps) {
  const [packageTab, setPackageTab] = useState<'ready-app' | 'publishing'>('ready-app');
  const isHi = lang === 'hi';

  return (
    <>
      {/* Section 1: Numbered Studio Capabilities on Neutral #EBEBEB Surface */}
      <section id="services" className="relative bg-[#EBEBEB] py-20 lg:py-24 overflow-hidden">
        <svg
          viewBox="0 0 1440 500"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="1320" cy="80" r="240" stroke="#162DB0" strokeOpacity="0.16" strokeWidth="1.2" />
          <circle cx="120" cy="440" r="210" stroke="#D8A900" strokeOpacity="0.22" strokeWidth="1.2" />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#162DB0]">
              {isHi
                ? 'स्टूडियो क्षमताएं · We Build For: Android, iOS & Unity'
                : 'Studio Capabilities · We Build For: Android, iOS & Unity'}
            </p>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#000985]">
              {isHi
                ? 'ऐप, वेबसाइट और गेम्स — ₹11,000/- से शुरू।'
                : 'Apps, websites & games engineered from ₹11,000/-.'}
            </h2>
            <p className="mt-3 text-base text-[#3E4566] leading-relaxed">
              {isHi
                ? 'चाहे आपको रेडी-टू-पब्लिश बिजनेस ऐप चाहिए, कस्टम Android/iOS/Unity ऐप व गेम बनवाना हो, या ऐप पब्लिशिंग सेवा लेनी हो—हर प्रोजेक्ट स्पष्ट डॉक्यूमेंटेशन के साथ डिलीवर होता है।'
                : 'Whether you need a ready-to-publish business app, a custom Android, iOS, or Unity build, a business website, or direct Google Play publishing support, every project ships with transparent specs.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {STUDIO_SERVICES.map((service) => (
              <div
                key={service.number}
                className="group rounded-2xl bg-white p-7 lg:p-8 border border-[#162DB0]/12 hover:border-[#162DB0]/40 hover:shadow-[0_18px_36px_-16px_rgba(0,9,133,0.16)] transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#EBEBEB]">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#000985]">
                      <span className="inline-block text-[#D8A900] mr-2.5 tabular-nums">
                        {service.number}
                      </span>
                      {pickText(service.title, lang)}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm lg:text-[15px] leading-relaxed text-[#3E4566]">
                    {pickText(service.summary, lang)}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-start gap-2.5 text-sm text-[#0A0E2A]"
                      >
                        <Check
                          className="w-4 h-4 text-[#162DB0] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{pickText(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Claim-to-Proof Adjacency Block */}
                <div className="mt-7 pt-5 border-t border-[#EBEBEB] flex items-baseline gap-4">
                  <span className="font-display text-2xl font-bold text-[#162DB0] tabular-nums shrink-0">
                    {service.proofMetric}
                  </span>
                  <span className="text-xs leading-relaxed text-[#5A6282]">
                    {pickText(service.proofContext, lang)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Dedicated Ready-to-Publish Business App & App Publishing Showcase (₹11,000/-) */}
          <div
            id="marketing"
            className="mt-10 relative overflow-hidden rounded-2xl p-7 lg:p-10 text-white ring-1 ring-[#F5CC00]/45 shadow-[0_24px_54px_-18px_rgba(0,9,133,0.48)]"
            style={{
              background:
                'radial-gradient(circle at 14% 16%, #162DB0 0%, #000985 56%, #00065E 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#D8A900] via-[#F5CC00] to-[#162DB0]"
            />

            {/* Header Row: Title + Starting Price + Platforms */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-white/14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5CC00]">
                  <Megaphone className="w-4 h-4 text-[#F5CC00]" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'ऑल-इन-वन बिजनेस ऐप व पब्लिशिंग · mehrafoundation.vercel.app'
                      : 'All-in-One Business App & Publishing · mehrafoundation.vercel.app'}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl lg:text-3xl font-bold tracking-tight text-white">
                  {isHi
                    ? 'रेडी-टू-पब्लिश ऐप और ऐप पब्लिशिंग सेवा — न्यूनतम शुरुआती कीमत ₹11,000/-'
                    : 'Ready-to-Publish App & App Publishing Service — Starting ₹11,000/-'}
                </h3>

                <p className="mt-2.5 text-sm lg:text-[15px] leading-relaxed text-white/84">
                  {pickText(READY_TO_PUBLISH_PACKAGE.paymentModel, lang)}
                </p>

                {/* We Build For Strip */}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#F5CC00]">
                    We Build For:
                  </span>
                  {STUDIO_CONTACT.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 border border-[#F5CC00]/35 font-semibold text-white"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5CC00]" aria-hidden="true" />
                      {platform}
                    </span>
                  ))}
                  <span className="text-white/75">
                    {isHi
                      ? '+ बिजनेस वेबसाइट्स · संपर्क: भंवर जी'
                      : '+ Business Websites · Contact: Bhanwar Ji'}
                  </span>
                </div>
              </div>

              {/* Price Callout Block */}
              <div className="shrink-0 rounded-xl bg-[#00065E]/85 border border-[#F5CC00]/45 px-6 py-4 lg:text-right">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F5CC00]">
                  {isHi ? 'न्यूनतम शुरुआती कीमत' : 'Minimum Starting Price'}
                </div>
                <div className="mt-1 font-display text-3xl lg:text-4xl font-bold text-white tabular-nums">
                  {READY_TO_PUBLISH_PACKAGE.price}
                </div>
                <div className="mt-0.5 text-xs text-white/78">
                  {isHi ? 'ऐप · वेबसाइट · गेम्स' : 'Apps · Websites · Games'}
                </div>
              </div>
            </div>

            {/* Interactive Royal Blue & Gold Module Switcher Tabs */}
            <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label={isHi ? 'पैकेज विवरण टैब' : 'Package detail tabs'}
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#00065E]/85 border border-white/14"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={packageTab === 'ready-app'}
                  onClick={() => setPackageTab('ready-app')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    packageTab === 'ready-app'
                      ? 'bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] shadow-[0_6px_16px_-6px_rgba(245,204,0,0.65)]'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi ? 'रेडी-टू-पब्लिश ऐप (8 मॉड्यूल)' : 'Ready-to-Publish App (रेडी-टू-पब्लिश ऐप)'}
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={packageTab === 'publishing'}
                  onClick={() => setPackageTab('publishing')}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    packageTab === 'publishing'
                      ? 'bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] shadow-[0_6px_16px_-6px_rgba(245,204,0,0.65)]'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Rocket className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi ? 'ऐप पब्लिशिंग सेवा' : 'App Publishing Service (ऐप पब्लिशिंग सेवा)'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    isHi
                      ? 'नमस्ते भंवर जी / मेहरा फाउंडेशन, मुझे ₹11,000/- शुरुआती पैकेज (रेडी-टू-पब्लिश ऐप / ऐप पब्लिशिंग सेवा / वेबसाइट / गेम) की जानकारी चाहिए।'
                      : 'Hello Bhanwar Ji / Mehra Foundation, I am interested in the ₹11,000/- starting package for Ready-to-Publish App, Website, Game (Android/iOS/Unity) or App Publishing Service.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] text-sm font-bold hover:brightness-105 transition-all whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(245,204,0,0.55)]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'WhatsApp पर बुक करें' : 'Book on WhatsApp'}</span>
                </a>

                <a
                  href={STUDIO_CONTACT.marketingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/18 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>{isHi ? 'मार्केटिंग पोर्टल देखें' : 'Marketing Portal'}</span>
                  <ExternalLink className="w-4 h-4 text-[#F5CC00]" />
                </a>
              </div>
            </div>

            {/* Active Tab Panel */}
            {packageTab === 'ready-app' ? (
              <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {READY_TO_PUBLISH_PACKAGE.readyAppModules.map((mod) => (
                  <div
                    key={mod.num}
                    className="rounded-xl bg-white/[0.07] border border-white/12 hover:border-[#F5CC00]/45 p-4 transition-colors"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-bold text-[#F5CC00] tabular-nums">
                        {mod.num}
                      </span>
                      <h4 className="font-display text-sm font-bold text-white">
                        {pickText(mod.title, lang)}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/78">
                      {pickText(mod.detail, lang)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative z-10 mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {READY_TO_PUBLISH_PACKAGE.publishingHighlights.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl bg-white/[0.07] border border-white/12 hover:border-[#F5CC00]/45 p-5 transition-colors"
                  >
                    <div className="font-mono text-xs font-bold text-[#F5CC00] tabular-nums">
                      {item.num}
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-white">
                      {pickText(item.title, lang)}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/80">
                      {pickText(item.detail, lang)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Turnkey Codebases & Engagement Scopes */}
      <section id="codebases" className="bg-white py-20 lg:py-24 border-b border-[#EBEBEB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#162DB0]">
                {isHi
                  ? 'रेडी-टू-पब्लिश ऐप, वेबसाइट, गेम्स और पब्लिशिंग · ₹11,000/- से शुरू'
                  : 'Ready-to-Publish Apps, Websites, Games & Publishing · Starting ₹11,000/-'}
              </p>
              <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#000985]">
                {isHi
                  ? 'मेहरा फाउंडेशन के साथ काम करने के तीन सरल विकल्प।'
                  : 'Three practical ways to work with Mehra Foundation.'}
              </h2>
            </div>
            <p className="text-sm text-[#5A6282] max-w-md">
              {isHi
                ? 'ऐप, वेबसाइट व गेम्स (Android, iOS, Unity) ₹11,000/- से शुरू — स्पष्ट कोटेशन, कोई छिपा शुल्क या अनिवार्य रेवेन्यू शेयर नहीं।'
                : 'Minimum starting price ₹11,000/- for Apps, Websites & Games across Android, iOS & Unity—transparent quotes with zero hidden fees.'}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {ENGAGEMENT_TIERS.map((tier) => {
              const isHighlighted = Boolean(tier.recommended);
              return (
                <div
                  key={tier.id}
                  className={`relative overflow-hidden rounded-2xl p-7 lg:p-8 flex flex-col justify-between transition-all duration-200 ${
                    isHighlighted
                      ? 'text-white ring-1 ring-[#F5CC00]/55 shadow-[0_24px_50px_-18px_rgba(0,9,133,0.45)]'
                      : 'bg-[#F6F6F7] text-[#0A0E2A] border border-[#162DB0]/14 hover:border-[#162DB0]/40 hover:bg-white hover:shadow-[0_18px_36px_-16px_rgba(0,9,133,0.12)]'
                  }`}
                  style={
                    isHighlighted
                      ? {
                          background:
                            'radial-gradient(circle at 85% 15%, #162DB0 0%, #000985 55%, #00065E 100%)',
                        }
                      : undefined
                  }
                >
                  {isHighlighted && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D8A900] via-[#F5CC00] to-[#D8A900]"
                    />
                  )}

                  <div className="relative z-10">
                    <div
                      className={`text-xs font-semibold ${
                        isHighlighted ? 'text-[#F5CC00]' : 'text-[#162DB0]'
                      }`}
                    >
                      {pickText(tier.cadence, lang)}
                    </div>

                    <h3
                      className={`mt-2 font-display text-2xl font-bold tracking-tight ${
                        isHighlighted ? 'text-white' : 'text-[#000985]'
                      }`}
                    >
                      {pickText(tier.title, lang)}
                    </h3>

                    {tier.price && (
                      <div
                        className={`mt-4 pb-4 border-b ${
                          isHighlighted ? 'border-white/15' : 'border-[#EBEBEB]'
                        }`}
                      >
                        <div
                          className={`font-display text-3xl font-bold tabular-nums ${
                            isHighlighted ? 'text-[#F5CC00]' : 'text-[#000985]'
                          }`}
                        >
                          {pickText(tier.price, lang)}
                        </div>
                        {tier.priceNote && (
                          <div
                            className={`mt-1 text-xs ${
                              isHighlighted ? 'text-white/75' : 'text-[#5A6282]'
                            }`}
                          >
                            {pickText(tier.priceNote, lang)}
                          </div>
                        )}
                      </div>
                    )}

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isHighlighted ? 'text-white/85' : 'text-[#3E4566]'
                      }`}
                    >
                      {pickText(tier.description, lang)}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {tier.includes.map((point) => (
                        <li
                          key={point.en}
                          className={`flex items-start gap-2.5 text-sm ${
                            isHighlighted ? 'text-white/95' : 'text-[#0A0E2A]'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#F5CC00]' : 'text-[#162DB0]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{pickText(point, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTier(tier)}
                    className={`relative z-10 mt-8 w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] shadow-[0_10px_24px_-10px_rgba(245,204,0,0.55)] hover:brightness-105'
                        : 'bg-gradient-to-r from-[#000985] to-[#162DB0] text-white hover:brightness-110'
                    }`}
                  >
                    <span>{pickText(tier.ctaLabel, lang)}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

