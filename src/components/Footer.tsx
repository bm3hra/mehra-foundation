import { ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_CONTACT, getWhatsAppUrl, pickText, type LanguageMode } from '../data/studioData';
import { BrandMark } from './BrandVisuals';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  lang: LanguageMode;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

export function Footer({ lang, onOpenLegal }: FooterProps) {
  const isHi = lang === 'hi';

  return (
    <footer className="bg-[#000985] text-white border-t border-white/12">
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#162DB0] via-[#F5CC00] to-[#D8A900]"
      />
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Column 1: Brand & Official Tagline */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
            >
              <BrandMark inverted className="w-8 h-8" />
              <span>{isHi ? STUDIO_CONTACT.brandHi : STUDIO_CONTACT.brand}</span>
            </a>
            <p className="text-sm leading-relaxed text-white/80 max-w-sm">
              {pickText(STUDIO_CONTACT.tagline, lang)}
            </p>
            <div className="flex flex-col items-start gap-1.5 font-mono text-xs">
              <a
                href={STUDIO_CONTACT.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5CC00]/90 hover:text-[#F5CC00] transition-colors"
              >
                <span>mehrafoundation.web.app</span>
                <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_CONTACT.marketingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5CC00]/90 hover:text-[#F5CC00] transition-colors"
              >
                <span>{STUDIO_CONTACT.marketingDomain}</span>
                <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-display text-sm font-bold text-[#F5CC00]">
              {isHi ? 'नेविगेशन' : 'Navigation'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a href="#top" className="hover:text-[#F5CC00] transition-colors">
                  {isHi ? 'हमारे बारे में (Who We Are)' : 'Who We Are'}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F5CC00] transition-colors">
                  {isHi ? 'हमारी सेवाएं (What We Do)' : 'What We Do'}
                </a>
              </li>
              <li>
                <a href="#apps" className="hover:text-[#F5CC00] transition-colors">
                  {isHi ? 'पोर्टफोलियो (Portfolio)' : 'Portfolio'}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F5CC00] transition-colors">
                  {isHi ? 'संपर्क (Contact)' : 'Contact'}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="font-display text-sm font-bold text-[#F5CC00]">
              {isHi ? 'कानूनी एवं सहायता (Legal & Support)' : 'Legal & Support'}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#F5CC00] transition-colors font-mono text-[13px] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F5CC00] shrink-0" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(
                    isHi
                      ? 'नमस्ते मेहरा फाउंडेशन, मुझे आपकी सेवाओं के बारे में जानकारी चाहिए।'
                      : 'Hello Mehra Foundation, I visited mehrafoundation.web.app and would like to connect.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F5CC00] transition-colors text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#F5CC00] shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'WhatsApp संदेश भेजें' : 'WhatsApp Message'}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#F5CC00] transition-colors font-mono text-[13px]"
                >
                  <Mail className="w-4 h-4 text-[#F5CC00] shrink-0" aria-hidden="true" />
                  <span>{STUDIO_CONTACT.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={STUDIO_CONTACT.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F5CC00] transition-colors"
                >
                  <span>Google Play Console</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#F5CC00]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_CONTACT.marketingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#F5CC00] transition-colors"
                >
                  <span>{isHi ? 'मार्केटिंग पोर्टल (Vercel)' : 'Marketing Portal (Vercel)'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#F5CC00]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#F5CC00] transition-colors cursor-pointer text-left"
                >
                  {isHi ? 'प्राइवेसी पॉलिसी डायरेक्टरी' : 'Privacy Policies Directory'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('support')}
                  className="hover:text-[#F5CC00] transition-colors cursor-pointer text-left"
                >
                  {isHi ? 'कस्टमर सपोर्ट व FAQs' : 'Customer Support & FAQs'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('deletion')}
                  className="hover:text-[#F5CC00] transition-colors cursor-pointer text-left"
                >
                  {isHi ? 'अकाउंट डिलीशन पोर्टल' : 'Account Deletion Portal'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            {isHi ? 'मेहरा फाउंडेशन। सर्वाधिकार सुरक्षित।' : 'Mehra Foundation. All rights reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#F5CC00] transition-colors cursor-pointer"
            >
              {isHi ? 'उपयोग की शर्तें' : 'Terms of Use'}
            </button>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="font-mono">Google Play ID {STUDIO_CONTACT.developerId}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
