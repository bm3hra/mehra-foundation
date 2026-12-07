import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { getWhatsAppUrl, pickText, type LanguageMode, type StudioApp } from '../data/studioData';
import { AppGraphicBanner } from './AppGraphicBanner';
import { AppEmblem, SmartImage } from './BrandVisuals';
import { LanguageSwitcher } from './LanguageSwitcher';

interface AppDetailDrawerProps {
  app: StudioApp | null;
  lang: LanguageMode;
  onLangChange: (lang: LanguageMode) => void;
  onClose: () => void;
  onRequestCodebase: (app: StudioApp) => void;
}

export function AppDetailDrawer({
  app,
  lang,
  onLangChange,
  onClose,
  onRequestCodebase,
}: AppDetailDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!app) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const isHi = lang === 'hi';
  const isBoth = lang === 'both';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(app.packageId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#000985]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-app-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white h-full overflow-y-auto flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Drawer Header */}
          <div className="sticky top-0 z-10 bg-[#000985] text-white px-6 py-5 border-b border-white/12 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <AppEmblem
                  iconKey={app.iconKey}
                  iconUrl={app.iconUrl}
                  alt={`${app.name.en} app icon`}
                  className="w-12 h-12 border-white/25"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F5CC00] truncate">
                    {pickText(app.categoryLabel, lang)} · {app.version}
                    {app.installBadge ? ` · ${pickText(app.installBadge, lang)}` : ''}
                  </p>
                  <h3
                    id="drawer-app-title"
                    className="font-display text-xl font-bold tracking-tight text-white truncate"
                  >
                    {isHi ? app.name.hi : app.name.en}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close app details"
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {isBoth && (
                <p className="text-xs text-white/85 truncate">{app.name.hi}</p>
              )}
              <LanguageSwitcher lang={lang} onChange={onLangChange} variant="dark" />
            </div>
          </div>

          {/* Preview Visual: Studio Photography OR Custom Blue-Gold Graphic Banner */}
          {app.image ? (
            <div className="aspect-[16/9] bg-[#000985] overflow-hidden">
              <SmartImage
                src={app.image}
                alt={`${app.name.en} showcase`}
                fallbackTitle={app.name.en}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <AppGraphicBanner app={app} className="aspect-[16/9]" />
          )}

          {/* Content Body */}
          <div className="p-6 lg:p-8 space-y-7">
            {/* Overview Block (English, Hindi, or Bilingual) */}
            {isBoth ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold text-[#162DB0]">English Overview</p>
                  <p className="text-sm font-semibold text-[#000985]">{app.subtitle.en}</p>
                  <p className="text-sm leading-relaxed text-[#3E4566]">{app.description.en}</p>
                </div>
                <div className="space-y-2 pt-5 md:pt-0 border-t md:border-t-0 md:border-l border-[#EBEBEB] md:pl-6">
                  <p className="text-[11px] font-semibold text-[#D8A900]">हिन्दी विवरण</p>
                  <p className="text-sm font-semibold text-[#000985]">{app.subtitle.hi}</p>
                  <p className="text-sm leading-relaxed text-[#3E4566]">{app.description.hi}</p>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-sm font-semibold text-[#162DB0]">
                  {pickText(app.subtitle, lang)}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3E4566]">
                  {pickText(app.description, lang)}
                </p>
              </div>
            )}

            {/* Package ID Strip */}
            <div className="p-4 rounded-xl bg-[#F6F6F7] border border-[#EBEBEB]">
              <div className="text-[11px] font-semibold text-[#5A6282]">
                {isHi ? 'Android पैकेज आईडी (Package ID)' : 'Android Package ID'}
              </div>
              <div className="mt-1 flex items-center justify-between gap-3">
                <code className="font-mono text-xs font-medium text-[#000985] break-all">
                  {app.packageId}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#EBEBEB] text-xs font-semibold text-[#000985] hover:border-[#162DB0] transition-colors cursor-pointer shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D8A900]" />
                      <span>{isHi ? 'कॉपी हुआ' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isHi ? 'कॉपी' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Technical Specifications Grid */}
            <div>
              <h4 className="font-display text-sm font-bold text-[#000985]">
                {isHi ? 'तकनीकी विवरण (Technical Specifications)' : 'Technical Specifications'}
              </h4>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-[#F6F6F7] border border-[#EBEBEB]">
                  <dt className="text-[#5A6282]">{isHi ? 'न्यूनतम SDK' : 'Minimum SDK'}</dt>
                  <dd className="mt-1 font-semibold text-[#000985] tabular-nums">{app.minSdk}</dd>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F6F6F7] border border-[#EBEBEB]">
                  <dt className="text-[#5A6282]">{isHi ? 'टारगेट SDK' : 'Target SDK'}</dt>
                  <dd className="mt-1 font-semibold text-[#000985] tabular-nums">{app.targetSdk}</dd>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F6F6F7] border border-[#EBEBEB]">
                  <dt className="text-[#5A6282]">{isHi ? 'ऐप साइज़' : 'Install Size'}</dt>
                  <dd className="mt-1 font-semibold text-[#000985] tabular-nums">{app.sizeMb}</dd>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F6F6F7] border border-[#EBEBEB]">
                  <dt className="text-[#5A6282]">{isHi ? 'उपलब्धता / मूल्य' : 'Distribution'}</dt>
                  <dd className="mt-1 font-semibold text-[#000985]">
                    {pickText(app.pricingModel, lang)}
                    {isBoth && (
                      <span className="block font-normal text-[#5A6282] mt-0.5">
                        {app.pricingModel.hi}
                      </span>
                    )}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Key Capabilities */}
            <div>
              <h4 className="font-display text-sm font-bold text-[#000985]">
                {isHi
                  ? 'प्रमुख विशेषताएं'
                  : isBoth
                    ? 'Key Capabilities · प्रमुख विशेषताएं'
                    : 'Key Capabilities'}
              </h4>
              <ul className="mt-3 space-y-3">
                {app.highlights.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-sm text-[#0A0E2A]">
                    <Check className="w-4 h-4 text-[#162DB0] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p>{isHi ? item.hi : item.en}</p>
                      {isBoth && (
                        <p className="mt-0.5 text-xs text-[#3E4566]">{item.hi}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Per-App Privacy Summary */}
            <div className="p-5 rounded-xl bg-[#EBEBEB]/75">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#000985]">
                <ShieldCheck className="w-4 h-4 text-[#D8A900]" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'डेटा सुरक्षा व प्राइवेसी विवरण'
                    : isBoth
                      ? 'Data Safety & Privacy · डेटा सुरक्षा विवरण'
                      : 'Data Safety & Privacy Statement'}
                </span>
              </div>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3E4566]">
                {app.privacyNotes.map((note) => (
                  <li key={note.en}>
                    <p>• {isHi ? note.hi : note.en}</p>
                    {isBoth && <p className="pl-3 mt-0.5 text-[#5A6282]">{note.hi}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="sticky bottom-0 bg-white border-t border-[#EBEBEB] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={app.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162DB0] hover:text-[#000985] transition-colors whitespace-nowrap"
            >
              <span>{isHi ? 'Google Play पर खोलें' : 'Open on Google Play'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <a
              href={getWhatsAppUrl(
                isHi
                  ? `नमस्ते मेहरा फाउंडेशन, मुझे ${app.name.en} (${app.packageId}) के बारे में जानकारी चाहिए।`
                  : `Hello Mehra Foundation, I have an inquiry regarding ${app.name.en} (${app.packageId}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#000985] hover:text-[#162DB0] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#D8A900]" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => onRequestCodebase(app)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5CC00] text-[#000985] text-sm font-semibold hover:bg-[#FFE047] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{isHi ? 'सोर्स कोड या कस्टम बिल्ड मांगें' : 'License or Build Similar'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
