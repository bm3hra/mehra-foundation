import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Search, X } from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  STUDIO_APPS,
  STUDIO_CONTACT,
  pickText,
  type AppCategoryKey,
  type LanguageMode,
  type StudioApp,
} from '../data/studioData';
import { AppGraphicBanner } from './AppGraphicBanner';
import { AppEmblem, SmartImage } from './BrandVisuals';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AppsShowcaseProps {
  lang: LanguageMode;
  onLangChange: (lang: LanguageMode) => void;
  onInspectApp: (app: StudioApp) => void;
  onLicenseApp: (app: StudioApp) => void;
}

export function AppsShowcase({
  lang,
  onLangChange,
  onInspectApp,
  onLicenseApp,
}: AppsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<AppCategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isHi = lang === 'hi';
  const isBoth = lang === 'both';

  const categoryCounts = useMemo(() => {
    const counts: Record<AppCategoryKey, number> = {
      all: STUDIO_APPS.length,
      developer: 0,
      utilities: 0,
      lifestyle: 0,
      games: 0,
    };
    for (const app of STUDIO_APPS) {
      counts[app.categoryKey] += 1;
    }
    return counts;
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDIO_APPS.filter((app) => {
      const matchesCategory =
        selectedCategory === 'all' || app.categoryKey === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        app.name.en.toLowerCase().includes(q) ||
        app.name.hi.toLowerCase().includes(q) ||
        app.subtitle.en.toLowerCase().includes(q) ||
        app.subtitle.hi.toLowerCase().includes(q) ||
        app.summary.en.toLowerCase().includes(q) ||
        app.summary.hi.toLowerCase().includes(q) ||
        app.packageId.toLowerCase().includes(q) ||
        app.categoryLabel.en.toLowerCase().includes(q) ||
        app.categoryLabel.hi.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyPackage = async (packageId: string) => {
    try {
      await navigator.clipboard.writeText(packageId);
      setCopiedId(packageId);
      window.setTimeout(() => setCopiedId((curr) => (curr === packageId ? null : curr)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="apps" className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#EBEBEB]">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#162DB0]">
              <span>
                {isHi ? 'Google Play Console कैटलॉग' : 'Google Play Console Portfolio'}
              </span>
              <span aria-hidden="true" className="text-[#D8A900]">·</span>
              <a
                href={STUDIO_CONTACT.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#000985] hover:text-[#162DB0] underline underline-offset-2"
              >
                <span className="font-mono">dev?id={STUDIO_CONTACT.developerId}</span>
                <ExternalLink className="w-3 h-3 text-[#D8A900]" />
              </a>
            </div>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#000985]">
              {isHi
                ? 'मेहरा फाउंडेशन के सभी प्रकाशित Android ऐप्स और गेम्स।'
                : 'All published Mehra Foundation Android apps & games.'}
            </h2>
            <p className="mt-3 text-base text-[#3E4566] leading-relaxed">
              {isHi
                ? 'हर ऐप की संपूर्ण जानकारी, पैकेज ID, प्राइवेसी विवरण और सीधा Google Play लिंक अंग्रेज़ी और हिन्दी दोनों भाषाओं में उपलब्ध है।'
                : 'Complete details, Android package IDs, privacy summaries, and direct Google Play links for every studio release—available in English, Hindi, or side-by-side bilingual view.'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <LanguageSwitcher lang={lang} onChange={onLangChange} variant="light" />
            <div className="text-sm text-[#5A6282] tabular-nums">
              {isHi ? (
                <>
                  <span className="font-semibold text-[#000985]">{filteredApps.length}</span> /{' '}
                  <span className="font-semibold text-[#000985]">{STUDIO_APPS.length}</span> ऐप्स
                </>
              ) : (
                <>
                  Showing <span className="font-semibold text-[#000985]">{filteredApps.length}</span>{' '}
                  of <span className="font-semibold text-[#000985]">{STUDIO_APPS.length}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Rich Royal Blue + Gold Category Filter Tabs + Search Bar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter apps by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#000985]/[0.05] border border-[#162DB0]/16 rounded-2xl shadow-xs"
          >
            {CATEGORY_OPTIONS.map((category) => {
              const active = selectedCategory === category.key;
              const count = categoryCounts[category.key];
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-[#000985] to-[#162DB0] text-white shadow-[0_6px_16px_-6px_rgba(0,9,133,0.55)] ring-1 ring-[#F5CC00]/65'
                      : 'text-[#000985]/80 hover:text-[#000985] hover:bg-[#F5CC00]/22'
                  }`}
                >
                  <span>{pickText(category.label, lang)}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-[#F5CC00]' : 'text-[#162DB0]/70'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#162DB0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isHi
                  ? 'ऐप का नाम या पैकेज ID खोजें...'
                  : 'Search app name, Hindi title, or package ID...'
              }
              aria-label="Search apps by English name, Hindi name, or package ID"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#F6F6F7] text-[#0A0E2A] placeholder:text-[#5A6282] border border-[#162DB0]/18 rounded-xl focus:bg-white focus:border-[#162DB0] focus:ring-2 focus:ring-[#F5CC00]/45 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded-md text-[#5A6282] hover:text-[#000985] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* App Catalog Grid */}
        {filteredApps.length === 0 ? (
          <div className="mt-12 py-16 px-6 rounded-2xl border border-[#EBEBEB] bg-[#F6F6F7] text-center">
            <p className="font-display text-lg font-semibold text-[#000985]">
              {isHi
                ? `"${searchQuery}" के लिए कोई ऐप नहीं मिला`
                : `No releases match "${searchQuery}"`}
            </p>
            <p className="mt-2 text-sm text-[#3E4566]">
              {isHi
                ? 'फ़िल्टर रीसेट करें या किसी अन्य ऐप या पैकेज ID से खोजें।'
                : 'Try clearing your filter or search for another utility, tool, or game.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#000985] to-[#162DB0] text-white text-sm font-semibold hover:brightness-110 transition-all cursor-pointer"
            >
              {isHi ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredApps.map((app, index) => {
              const isLeadFeature =
                selectedCategory === 'all' && !searchQuery && index === 0 && app.image;

              return (
                <article
                  key={app.id}
                  className={`group relative flex flex-col justify-between rounded-2xl border border-[#EBEBEB] bg-white hover:border-[#162DB0]/50 hover:shadow-[0_20px_42px_-16px_rgba(0,9,133,0.18)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden ${
                    isLeadFeature ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual Header: Studio Photography OR Custom Blue-Gold Geometric Icon Graphic */}
                  {app.image ? (
                    <div
                      className={`relative overflow-hidden bg-[#000985] ${
                        isLeadFeature ? 'lg:col-span-6 h-64 lg:h-full' : 'aspect-[4/3]'
                      }`}
                    >
                      <SmartImage
                        src={app.image}
                        alt={`${app.name.en} — ${app.subtitle.en}`}
                        fallbackTitle={app.name.en}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#000985]/45 to-transparent"
                      />
                    </div>
                  ) : (
                    <AppGraphicBanner app={app} className="aspect-[4/3]" />
                  )}

                  {/* Card Body */}
                  <div
                    className={`p-6 flex flex-col justify-between flex-1 ${
                      isLeadFeature ? 'lg:col-span-6 lg:p-8' : ''
                    }`}
                  >
                    <div>
                      {/* Quiet Unboxed Metadata Line (Zero-Pill Discipline) */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5A6282] tabular-nums">
                        <span className="font-semibold text-[#162DB0]">
                          {pickText(app.categoryLabel, lang)}
                        </span>
                        <span aria-hidden="true" className="text-[#D8A900]">·</span>
                        <span>{app.version}</span>
                        <span aria-hidden="true" className="text-[#D8A900]">·</span>
                        <span>{app.sizeMb}</span>
                        {app.installBadge && (
                          <>
                            <span aria-hidden="true" className="text-[#D8A900]">·</span>
                            <span className="font-semibold text-[#000985]">
                              {pickText(app.installBadge, lang)}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Title + Real Play Console App Icon on Every Card */}
                      <div className="mt-3.5 flex items-start gap-3.5">
                        <AppEmblem
                          iconKey={app.iconKey}
                          iconUrl={app.iconUrl}
                          alt={`${app.name.en} app icon`}
                          className="w-12 h-12 shadow-xs ring-1 ring-[#000985]/10"
                        />
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold tracking-tight text-[#000985] group-hover:text-[#162DB0] transition-colors">
                            {isHi ? app.name.hi : app.name.en}
                          </h3>
                          {isBoth && (
                            <p className="mt-0.5 text-sm font-semibold text-[#162DB0]">
                              {app.name.hi}
                            </p>
                          )}
                          <p className="mt-1 text-sm font-medium text-[#3E4566]">
                            {isHi ? app.subtitle.hi : app.subtitle.en}
                          </p>
                        </div>
                      </div>

                      {/* English / Hindi Summary */}
                      <p className="mt-3.5 text-sm leading-relaxed text-[#3E4566]">
                        {isHi ? app.summary.hi : app.summary.en}
                      </p>

                      {isBoth && (
                        <div className="mt-3 pt-3 border-t border-[#EBEBEB] space-y-1">
                          <p className="text-[11px] font-semibold text-[#D8A900]">हिन्दी विवरण</p>
                          <p className="text-xs leading-relaxed text-[#3E4566]">
                            {app.summary.hi}
                          </p>
                        </div>
                      )}

                      {/* Monospace Package Identifier Row */}
                      <div className="mt-4 flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#000985]/[0.03] border border-[#162DB0]/14">
                        <code className="font-mono text-[11px] text-[#000985] truncate">
                          {app.packageId}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopyPackage(app.packageId)}
                          aria-label={`Copy package ID for ${app.name.en}`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#162DB0] hover:text-[#000985] transition-colors cursor-pointer shrink-0"
                        >
                          {copiedId === app.packageId ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#D8A900]" />
                              <span className="text-[#000985]">{isHi ? 'कॉपी हुआ' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>{isHi ? 'कॉपी' : 'Copy'}</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Quiet Privacy & Pricing Footnote */}
                      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5A6282]">
                        <span>{pickText(app.pricingModel, lang)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{pickText(app.privacyMode, lang)}</span>
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-6 pt-4 border-t border-[#EBEBEB] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onInspectApp(app)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#000985] hover:text-[#162DB0] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {isHi
                            ? 'पूरा विवरण'
                            : isBoth
                              ? 'Full Details (EN/हिं)'
                              : 'Inspect Specs'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#D8A900]" />
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={app.playUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#000985] to-[#162DB0] hover:brightness-110 transition-all duration-150 whitespace-nowrap shadow-xs"
                        >
                          <span>{isHi ? 'Play Store' : 'Google Play'}</span>
                          <ExternalLink className="w-3 h-3 text-[#F5CC00]" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onLicenseApp(app)}
                          className="px-3.5 py-2 rounded-lg text-xs font-semibold text-[#000985] bg-[#F5CC00]/28 hover:bg-[#F5CC00] border border-[#D8A900]/30 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          {isHi ? 'कोड' : 'Code'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
