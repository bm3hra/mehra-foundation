import type { LanguageMode } from '../data/studioData';

interface LanguageSwitcherProps {
  lang: LanguageMode;
  onChange: (lang: LanguageMode) => void;
  variant?: 'dark' | 'light';
}

const MODES: { id: LanguageMode; label: string }[] = [
  { id: 'both', label: 'EN + हिन्दी' },
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
];

export function LanguageSwitcher({
  lang,
  onChange,
  variant = 'light',
}: LanguageSwitcherProps) {
  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label="Display language"
      className={`inline-flex items-center gap-1 p-1 rounded-xl ${
        isDark
          ? 'bg-[#00065E]/90 border border-[#D8A900]/40 shadow-sm'
          : 'bg-[#000985]/[0.05] border border-[#162DB0]/18 shadow-xs'
      }`}
    >
      {MODES.map((mode) => {
        const active = lang === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(mode.id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              active
                ? isDark
                  ? 'bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] shadow-sm'
                  : 'bg-gradient-to-r from-[#000985] to-[#162DB0] text-[#F5CC00] shadow-sm'
                : isDark
                  ? 'text-white/80 hover:text-[#F5CC00] hover:bg-white/10'
                  : 'text-[#000985]/80 hover:text-[#000985] hover:bg-[#F5CC00]/22'
            }`}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
