import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { LanguageMode } from '../data/studioData';
import { BrandMark } from './BrandVisuals';

interface NavbarProps {
  lang: LanguageMode;
  onRequestQuote: () => void;
}

const NAV_ITEMS = [
  { href: '#top', en: 'Who We Are', hi: 'हमारे बारे में' },
  { href: '#services', en: 'What We Do', hi: 'हमारी सेवाएं' },
  { href: '#apps', en: 'Portfolio', hi: 'पोर्टफोलियो' },
  { href: '#contact', en: 'Contact', hi: 'संपर्क' },
];

export function Navbar({ lang, onRequestQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHi = lang === 'hi';

  const handleMobileAction = () => {
    setMobileOpen(false);
    onRequestQuote();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#000985]/96 backdrop-blur-md border-b border-white/12 shadow-[0_6px_24px_-12px_rgba(0,6,94,0.65)]">
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#162DB0] via-[#F5CC00] to-[#D8A900]"
      />
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <BrandMark inverted className="w-7 h-7" />
          <span>{isHi ? 'मेहरा फाउंडेशन' : 'Mehra Foundation'}</span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#F5CC00] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#F5CC00] hover:after:w-full after:transition-all after:duration-150"
            >
              {isHi ? item.hi : item.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#F5CC00] text-[#000985] text-sm font-semibold hover:bg-[#FFE047] active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isHi ? 'कोटेशन मांगें' : 'Request Quote'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#000985] border-t border-white/12 px-6 py-5">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-white/90 hover:text-[#F5CC00] border-b border-white/10 transition-colors"
              >
                {isHi ? item.hi : item.en}
              </a>
            ))}
            <button
              type="button"
              onClick={handleMobileAction}
              className="mt-4 w-full py-3 px-5 rounded-lg bg-[#F5CC00] text-[#000985] text-sm font-semibold hover:bg-[#FFE047] transition-colors cursor-pointer"
            >
              {isHi ? 'कोटेशन मांगें' : 'Request Quote'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
