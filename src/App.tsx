import { useState } from 'react';
import { AppDetailDrawer } from './components/AppDetailDrawer';
import { AppsShowcase } from './components/AppsShowcase';
import { ContactSection, type InquiryPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import type { EngagementTier, LanguageMode, StudioApp } from './data/studioData';

export default function App() {
  const [lang, setLang] = useState<LanguageMode>('both');
  const [inspectedApp, setInspectedApp] = useState<StudioApp | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  const scrollToContact = (prefill?: Omit<InquiryPrefill, 'nonce'>) => {
    if (prefill) {
      setInquiryPrefill({ ...prefill, nonce: Date.now() });
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestQuote = () => {
    scrollToContact({
      inquiryType: 'Custom App, Website or Game (Android / iOS / Unity)',
      subject:
        lang === 'hi'
          ? 'नया ऐप / वेबसाइट / गेम प्रोजेक्ट (₹11,000/- से शुरू)'
          : 'New App / Website / Game Project (Starting ₹11,000/-)',
      notes: '',
    });
  };

  const handleLicenseApp = (app: StudioApp) => {
    setInspectedApp(null);
    scrollToContact({
      inquiryType: 'Ready-to-Publish App (Starting ₹11,000/-)',
      subject: `${app.name.en} (${app.packageId})`,
      notes:
        lang === 'hi'
          ? `नमस्ते मेहरा फाउंडेशन टीम, मैं ${app.name.en} (${app.packageId}) के रेडी-टू-पब्लिश ऐप / सोर्स कोड या कस्टम बिल्ड के बारे में जानकारी चाहता/चाहती हूँ।`
          : `Hi Mehra Foundation team, I am interested in licensing the source code or commissioning a customized build based on ${app.name.en} (${app.packageId}).`,
    });
  };

  const handleSelectTier = (tier: EngagementTier) => {
    const typeMap: Record<string, string> = {
      'source-code': 'Ready-to-Publish App (Starting ₹11,000/-)',
      'custom-build': 'Custom App, Website or Game (Android / iOS / Unity)',
      'play-publishing': 'App Publishing Service (Google Play)',
    };
    scrollToContact({
      inquiryType: typeMap[tier.id] ?? 'Custom App, Website or Game (Android / iOS / Unity)',
      subject: lang === 'hi' ? tier.title.hi : tier.title.en,
      notes:
        lang === 'hi'
          ? `नमस्ते मेहरा फाउंडेशन टीम, मुझे "${tier.title.hi}" के लिए कोटेशन चाहिए। मेरी आवश्यकताएं इस प्रकार हैं: `
          : `Hi Mehra Foundation team, I would like a quote for "${tier.title.en}". Here are my requirements: `,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0E2A]">
      <Navbar lang={lang} onRequestQuote={handleRequestQuote} />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          onLangChange={setLang}
          onCommissionClick={handleRequestQuote}
        />
        <AppsShowcase
          lang={lang}
          onLangChange={setLang}
          onInspectApp={(app) => setInspectedApp(app)}
          onLicenseApp={handleLicenseApp}
        />
        <ServicesSection lang={lang} onSelectTier={handleSelectTier} />
        <ContactSection
          lang={lang}
          prefill={inquiryPrefill}
          onOpenLegal={(doc) => setLegalDoc(doc)}
        />
      </main>

      <Footer lang={lang} onOpenLegal={(doc) => setLegalDoc(doc)} />

      <AppDetailDrawer
        app={inspectedApp}
        lang={lang}
        onLangChange={setLang}
        onClose={() => setInspectedApp(null)}
        onRequestCodebase={handleLicenseApp}
      />

      <LegalModal
        docType={legalDoc}
        lang={lang}
        onSwitchDoc={(doc) => setLegalDoc(doc)}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
