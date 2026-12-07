import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  STUDIO_APPS,
  STUDIO_CONTACT,
  STUDIO_FAQS,
  getWhatsAppUrl,
  pickText,
  type LanguageMode,
} from '../data/studioData';
import { AppEmblem } from './BrandVisuals';

export type LegalDocType = 'privacy' | 'support' | 'deletion' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  lang: LanguageMode;
  onSwitchDoc: (doc: Exclude<LegalDocType, null>) => void;
  onClose: () => void;
}

const PORTAL_TABS: { id: Exclude<LegalDocType, null>; en: string; hi: string }[] = [
  { id: 'privacy', en: 'Privacy Policies Directory', hi: 'प्राइवेसी डायरेक्टरी' },
  { id: 'support', en: 'Customer Support & FAQs', hi: 'सपोर्ट व FAQs' },
  { id: 'deletion', en: 'Account Deletion Portal', hi: 'अकाउंट डिलीशन' },
  { id: 'terms', en: 'Terms of Use', hi: 'उपयोग की शर्तें' },
];

export function LegalModal({ docType, lang, onSwitchDoc, onClose }: LegalModalProps) {
  const [expandedFaqId, setExpandedFaqId] = useState<string>(STUDIO_FAQS[0].id);
  const [selectedPolicyAppId, setSelectedPolicyAppId] = useState<string>(STUDIO_APPS[0].id);

  // Account Deletion Portal Form State
  const [deleteAppId, setDeleteAppId] = useState<string>(STUDIO_APPS[1].id);
  const [deleteEmail, setDeleteEmail] = useState('');
  const [deleteNotes, setDeleteNotes] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleteRef, setDeleteRef] = useState<string | null>(null);

  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isHi = lang === 'hi';
  const activePolicyApp =
    STUDIO_APPS.find((item) => item.id === selectedPolicyAppId) ?? STUDIO_APPS[0];
  const activeDeleteApp =
    STUDIO_APPS.find((item) => item.id === deleteAppId) ?? STUDIO_APPS[0];

  const handleDeletionSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(deleteEmail.trim())) {
      setDeleteError(
        isHi
          ? 'कृपया सही ईमेल पता दर्ज करें ताकि हम डिलीशन की पुष्टि भेज सकें।'
          : 'Please enter a valid email address so we can confirm data deletion.'
      );
      return;
    }
    setDeleteError('');
    setDeleteRef(`DEL-${Date.now().toString().slice(-6)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000985]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-white rounded-2xl overflow-hidden flex flex-col shadow-2xl ring-1 ring-[#F5CC00]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header + Interactive Portal Tabs */}
        <div
          className="text-white px-6 pt-5 pb-4 space-y-4"
          style={{
            background:
              'radial-gradient(circle at 85% 10%, #162DB0 0%, #000985 55%, #00065E 100%)',
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#F5CC00]">
                {isHi
                  ? 'मेहरा फाउंडेशन · कानूनी एवं सहायता केंद्र'
                  : 'Mehra Foundation · Legal & Support Center'}
              </p>
              <h3 id="legal-modal-title" className="mt-1 font-display text-xl lg:text-2xl font-bold">
                {docType === 'privacy' &&
                  (isHi ? 'प्राइवेसी पॉलिसी डायरेक्टरी (सभी 10 ऐप्स)' : 'Privacy Policies Directory')}
                {docType === 'support' &&
                  (isHi ? 'कस्टमर सपोर्ट और सामान्य प्रश्न (FAQs)' : 'Customer Support & FAQs')}
                {docType === 'deletion' &&
                  (isHi ? 'अकाउंट और डेटा डिलीशन पोर्टल' : 'Account & Data Deletion Portal')}
                {docType === 'terms' &&
                  (isHi ? 'उपयोग की शर्तें और सोर्स कोड लाइसेंस' : 'Terms of Use & Source Licensing')}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portal dialog"
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Portal Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {PORTAL_TABS.map((tab) => {
              const active = docType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSwitchDoc(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] shadow-sm'
                      : 'bg-white/10 text-white/85 hover:bg-white/18 hover:text-[#F5CC00]'
                  }`}
                >
                  {isHi ? tab.hi : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portal Content Area */}
        <div className="p-6 lg:p-7 overflow-y-auto space-y-6 text-sm leading-relaxed text-[#3E4566]">
          {/* 1. PRIVACY POLICIES DIRECTORY */}
          {docType === 'privacy' && (
            <div className="space-y-6">
              <p>
                {isHi
                  ? 'मेहरा फाउंडेशन के प्रत्येक Google Play ऐप के लिए अलग और पारदर्शी डेटा सुरक्षा विवरण नीचे दिया गया है। किसी भी ऐप को चुनकर उसकी प्राइवेसी पॉलिसी पढ़ें:'
                  : 'Select any published Mehra Foundation application below to inspect its dedicated Google Play Data Safety & Privacy Policy summary.'}
              </p>

              {/* App Directory Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {STUDIO_APPS.map((app) => {
                  const selected = app.id === activePolicyApp.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setSelectedPolicyAppId(app.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#000985] text-white border-[#000985] ring-1 ring-[#F5CC00]/60'
                          : 'bg-[#F6F6F7] text-[#0A0E2A] border-[#EBEBEB] hover:border-[#162DB0]/45 hover:bg-white'
                      }`}
                    >
                      <AppEmblem
                        iconKey={app.iconKey}
                        iconUrl={app.iconUrl}
                        alt={app.name.en}
                        className="w-9 h-9"
                      />
                      <div className="min-w-0">
                        <div
                          className={`text-xs font-bold truncate ${
                            selected ? 'text-white' : 'text-[#000985]'
                          }`}
                        >
                          {isHi ? app.name.hi : app.name.en}
                        </div>
                        <div
                          className={`font-mono text-[11px] truncate ${
                            selected ? 'text-[#F5CC00]' : 'text-[#5A6282]'
                          }`}
                        >
                          {app.packageId}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected App Dedicated Privacy Policy Panel */}
              <div className="rounded-xl border border-[#162DB0]/20 bg-[#F6F6F7] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EBEBEB]">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#162DB0]">
                      <ShieldCheck className="w-4 h-4 text-[#D8A900]" />
                      <span>{pickText(activePolicyApp.privacyMode, lang)}</span>
                    </div>
                    <h4 className="mt-1 font-display text-lg font-bold text-[#000985]">
                      {activePolicyApp.name.en}
                      {lang !== 'en' && (
                        <span className="ml-2 text-sm font-semibold text-[#162DB0]">
                          ({activePolicyApp.name.hi})
                        </span>
                      )}
                    </h4>
                  </div>
                  <a
                    href={activePolicyApp.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#162DB0] hover:text-[#000985]"
                  >
                    <span>Google Play</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <ul className="space-y-2.5 text-sm text-[#0A0E2A]">
                  {activePolicyApp.privacyNotes.map((note) => (
                    <li key={note.en} className="space-y-0.5">
                      <p>• {isHi ? note.hi : note.en}</p>
                      {lang === 'both' && <p className="pl-3 text-xs text-[#5A6282]">{note.hi}</p>}
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#5A6282] pt-2 border-t border-[#EBEBEB]">
                  {isHi
                    ? `प्राइवेसी से जुड़े प्रश्नों के लिए ${STUDIO_CONTACT.email} या ${STUDIO_CONTACT.phone} पर संपर्क करें।`
                    : `For privacy or Data Safety questions regarding ${activePolicyApp.name.en}, contact ${STUDIO_CONTACT.email} or call ${STUDIO_CONTACT.phone}.`}
                </p>
              </div>
            </div>
          )}

          {/* 2. CUSTOMER SUPPORT & FAQS */}
          {docType === 'support' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#000985] text-white hover:bg-[#162DB0] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#F5CC00] text-[#000985] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#F5CC00] font-medium">
                      {isHi ? 'डायरेक्ट कॉल' : 'Direct Call'}
                    </div>
                    <div className="font-mono text-xs font-bold tabular-nums truncate">
                      {STUDIO_CONTACT.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl(
                    isHi
                      ? 'नमस्ते मेहरा फाउंडेशन सपोर्ट टीम, मुझे सहायता चाहिए।'
                      : 'Hello Mehra Foundation Support, I need assistance with one of your apps.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] hover:brightness-105 transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#000985] text-[#F5CC00] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#000985]/80">
                      {isHi ? 'तुरंत चैट' : 'Instant Chat'}
                    </div>
                    <div className="text-xs font-bold truncate">
                      {isHi ? 'WhatsApp संदेश' : 'WhatsApp Message'}
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#F6F6F7] border border-[#162DB0]/20 text-[#000985] hover:border-[#162DB0] transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#000985] text-[#F5CC00] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#5A6282] font-medium">
                      {isHi ? 'सपोर्ट ईमेल' : 'Support Email'}
                    </div>
                    <div className="font-mono text-[11px] font-bold truncate">
                      {STUDIO_CONTACT.email}
                    </div>
                  </div>
                </a>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-base font-bold text-[#000985]">
                  {isHi ? 'अक्सर पूछे जाने वाले प्रश्न (FAQs)' : 'Frequently Asked Questions'}
                </h4>

                {STUDIO_FAQS.map((faq) => {
                  const open = expandedFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-xl border border-[#EBEBEB] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedFaqId(open ? '' : faq.id)}
                        aria-expanded={open}
                        className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left font-semibold text-[#000985] hover:bg-[#F6F6F7] transition-colors cursor-pointer"
                      >
                        <span className="text-sm">{pickText(faq.question, lang)}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#162DB0] shrink-0 transition-transform duration-150 ${
                            open ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {open && (
                        <div className="px-4 pb-4 pt-1 text-sm text-[#3E4566] border-t border-[#EBEBEB]/70 space-y-1.5">
                          <p>{pickText(faq.answer, lang)}</p>
                          {lang === 'both' && (
                            <p className="text-xs text-[#5A6282] pt-1">{faq.answer.hi}</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. ACCOUNT DELETION PORTAL */}
          {docType === 'deletion' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-[#000985]/[0.05] border border-[#162DB0]/18 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#000985]">
                  <Trash2 className="w-4 h-4 text-[#D8A900]" />
                  <span>
                    {isHi
                      ? 'Google Play डेटा व अकाउंट डिलीशन प्रक्रिया'
                      : 'Google Play Account & Data Deletion Policy'}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#3E4566]">
                  {isHi
                    ? 'अधिकांश मेहरा फाउंडेशन ऐप्स में कोई सर्वर अकाउंट नहीं होता—फ़ोन से ऐप अनइंस्टॉल या क्लियर डेटा करते ही सारा लोकल डेटा तुरंत मिट जाता है। यदि आपने Trackly बैकअप या सपोर्ट ईमेल के माध्यम से कोई डेटा साझा किया है, तो नीचे अनुरोध सबमिट करें (7 कार्य दिनों में स्थायी रूप से हटाया जाएगा)।'
                    : 'Most Mehra Foundation apps require no account and store data strictly on your device—clearing storage or uninstalling removes all local data immediately. If you used optional cloud backup (such as Trackly) or wish to erase support correspondence, submit a verified deletion request below (processed within 7 business days).'}
                </p>
              </div>

              {deleteRef ? (
                <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#162DB0]/25 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#000985] font-display font-bold text-base">
                    <Check className="w-5 h-5 text-[#D8A900]" />
                    <span>
                      {isHi
                        ? `डिलीशन अनुरोध तैयार · Ref ${deleteRef}`
                        : `Deletion Request Prepared · Ref ${deleteRef}`}
                    </span>
                  </div>
                  <p className="text-sm text-[#3E4566]">
                    {isHi
                      ? `कृपया नीचे क्लिक कर ${STUDIO_CONTACT.email} पर पुष्टिकरण ईमेल भेजें ताकि ${activeDeleteApp.name.en} से जुड़ा आपका अनुरोध तुरंत सत्यापित हो सके।`
                      : `Click below to dispatch your signed deletion request for ${activeDeleteApp.name.en} (${activeDeleteApp.packageId}) to ${STUDIO_CONTACT.email}.`}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
                        `[${deleteRef}] Account & Data Deletion Request — ${activeDeleteApp.name.en}`
                      )}&body=${encodeURIComponent(
                        `Reference: ${deleteRef}\nApp: ${activeDeleteApp.name.en} (${activeDeleteApp.packageId})\nUser Email: ${deleteEmail}\nDetails: ${deleteNotes || 'Please delete all associated account or support records.'}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] text-sm font-bold hover:brightness-105 transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{isHi ? 'पुष्टिकरण ईमेल भेजें' : 'Send Deletion Email'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteRef(null);
                        setDeleteEmail('');
                        setDeleteNotes('');
                      }}
                      className="px-4 py-2.5 rounded-lg bg-[#EBEBEB] text-[#000985] text-sm font-semibold hover:bg-[#000985] hover:text-white transition-colors cursor-pointer"
                    >
                      {isHi ? 'नया अनुरोध' : 'New Request'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleDeletionSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="delete-app-select"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi ? 'ऐप चुनें' : 'Select Application'}
                      </label>
                      <select
                        id="delete-app-select"
                        value={deleteAppId}
                        onChange={(e) => setDeleteAppId(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EBEBEB] bg-[#F6F6F7] text-[#0A0E2A] focus:bg-white focus:border-[#162DB0]"
                      >
                        {STUDIO_APPS.map((app) => (
                          <option key={app.id} value={app.id}>
                            {app.name.en} ({app.packageId})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="delete-email-input"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi ? 'आपका ईमेल पता' : 'Account / Contact Email'}
                      </label>
                      <input
                        id="delete-email-input"
                        type="email"
                        value={deleteEmail}
                        onChange={(e) => {
                          setDeleteEmail(e.target.value);
                          if (deleteError) setDeleteError('');
                        }}
                        placeholder="you@email.com"
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[#F6F6F7] text-[#0A0E2A] focus:bg-white ${
                          deleteError
                            ? 'border-red-600'
                            : 'border-[#EBEBEB] focus:border-[#162DB0]'
                        }`}
                      />
                      {deleteError && (
                        <p className="mt-1 text-xs font-medium text-red-700">{deleteError}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="delete-notes"
                      className="block text-xs font-semibold text-[#000985] mb-1.5"
                    >
                      {isHi ? 'अतिरिक्त विवरण (वैकल्पिक)' : 'Additional Details (Optional)'}
                    </label>
                    <textarea
                      id="delete-notes"
                      rows={3}
                      value={deleteNotes}
                      onChange={(e) => setDeleteNotes(e.target.value)}
                      placeholder={
                        isHi
                          ? 'बताएं कि कौन-सा बैकअप या ईमेल रिकॉर्ड हटाना है...'
                          : 'Specify any optional synced data or support emails you want erased...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#EBEBEB] bg-[#F6F6F7] text-[#0A0E2A] focus:bg-white focus:border-[#162DB0]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#000985] text-white text-sm font-semibold hover:bg-[#162DB0] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 text-[#F5CC00]" />
                    <span>
                      {isHi ? 'डिलीशन अनुरोध तैयार करें' : 'Prepare Deletion Request'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          )}

          {/* 4. TERMS OF USE */}
          {docType === 'terms' && (
            <div className="space-y-4">
              <p>
                {isHi
                  ? 'मेहरा फाउंडेशन के Android ऐप्स, गेम्स, या कस्टम सॉफ्टवेयर व सोर्स कोड सेवाओं का उपयोग करने पर नीचे दी गई शर्तें लागू होती हैं।'
                  : 'By using Mehra Foundation mobile applications or commissioning custom Android engineering, publishing, or source-code licensing services, you agree to the terms below.'}
              </p>
              <div>
                <h4 className="font-display text-base font-bold text-[#000985]">
                  {isHi ? '1. Google Play उपभोक्ता ऐप्स' : '1. Google Play Applications'}
                </h4>
                <p className="mt-1">
                  {isHi
                    ? 'हमारे सभी ऐप्स व्यक्तिगत एवं डेवलपर उपयोग हेतु उपलब्ध हैं। PRO संस्करण और इन-ऐप अपग्रेड Google Play Billing के माध्यम से प्रोसेस होते हैं।'
                    : 'All consumer and developer applications published on Google Play are provided for lawful personal or technical use. PRO editions and upgrades follow Google Play Billing policies.'}
                </p>
              </div>
              <div>
                <h4 className="font-display text-base font-bold text-[#000985]">
                  {isHi ? '2. सोर्स कोड लाइसेंसिंग व कस्टम प्रोजेक्ट' : '2. Source Code Licensing & Services'}
                </h4>
                <p className="mt-1">
                  {isHi
                    ? `कस्टम ऐप डेवलपमेंट, पब्लिशिंग और सोर्स कोड लाइसेंस ${STUDIO_CONTACT.email} या ${STUDIO_CONTACT.phone} के ज़रिए तय लिखित स्कोप के अनुसार डिलीवर होते हैं।`
                    : `Turnkey codebases, custom builds, and Play Console publishing engagements are governed by written project milestones confirmed via ${STUDIO_CONTACT.email} or ${STUDIO_CONTACT.phone}.`}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-[#F6F6F7] border-t border-[#EBEBEB] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#5A6282] font-mono">
            {STUDIO_CONTACT.phone} · {STUDIO_CONTACT.email}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#000985] text-white text-sm font-semibold hover:bg-[#162DB0] transition-colors cursor-pointer"
          >
            {isHi ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
