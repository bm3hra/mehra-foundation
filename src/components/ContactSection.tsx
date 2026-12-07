import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FileText,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { STUDIO_CONTACT, getWhatsAppUrl, type LanguageMode } from '../data/studioData';
import type { LegalDocType } from './LegalModal';

export interface InquiryPrefill {
  inquiryType: string;
  subject: string;
  notes: string;
  nonce: number;
}

interface ContactSectionProps {
  lang: LanguageMode;
  prefill: InquiryPrefill | null;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

const INQUIRY_TYPES = [
  {
    value: 'Ready-to-Publish App (Starting ₹11,000/-)',
    hi: 'रेडी-टू-पब्लिश ऐप (₹11,000/- से शुरू)',
  },
  {
    value: 'Custom App, Website or Game (Android / iOS / Unity)',
    hi: 'कस्टम ऐप, वेबसाइट या गेम (Android / iOS / Unity)',
  },
  {
    value: 'App Publishing Service (Google Play)',
    hi: 'ऐप पब्लिशिंग सेवा (Google Play)',
  },
  {
    value: 'App & Digital Marketing Campaign',
    hi: 'ऐप व डिजिटल मार्केटिंग कैंपेन',
  },
  {
    value: 'App Support or Bug Report',
    hi: 'ऐप सहायता या बग रिपोर्ट',
  },
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ lang, prefill, onOpenLegal }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0].value);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    inquiryType: string;
    subject: string;
    referenceId: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const isHi = lang === 'hi';

  useEffect(() => {
    if (!prefill) return;
    setSubmittedRecord(null);
    setInquiryType(prefill.inquiryType);
    setSubject(prefill.subject);
    if (prefill.notes) {
      setMessage(prefill.notes);
    }
    setErrors({});
  }, [prefill]);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField((curr) => (curr === field ? null : curr)), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = isHi
        ? 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।'
        : 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = isHi
        ? 'कृपया सही ईमेल पता दर्ज करें ताकि हम उत्तर दे सकें।'
        : 'Please enter a valid email address so we can reply.';
    }
    if (message.trim().length < 15) {
      next.message = isHi
        ? 'कृपया अपने प्रोजेक्ट या प्रश्न का संक्षिप्त विवरण लिखें (कम से कम 15 अक्षर)।'
        : 'Please share a brief overview of your project or request (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const referenceId = `MF-${Date.now().toString().slice(-6)}`;
    setSubmittedRecord({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
      subject: subject.trim() || inquiryType,
      referenceId,
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="privacy" className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Privacy, Support & Account Deletion Center Strip */}
        <div
          className="relative overflow-hidden rounded-2xl p-7 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-20 text-white ring-1 ring-[#F5CC00]/35 shadow-[0_22px_48px_-18px_rgba(0,9,133,0.4)]"
          style={{
            background:
              'radial-gradient(circle at 88% 20%, #162DB0 0%, #000985 56%, #00065E 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#162DB0] via-[#F5CC00] to-[#D8A900]"
          />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5CC00]">
              <ShieldCheck className="w-4 h-4 text-[#F5CC00]" aria-hidden="true" />
              <span>
                {isHi
                  ? 'प्राइवेसी-फर्स्ट नीति · Google Play Data Safety व सहायता'
                  : 'Privacy-First Policy · Legal & Support Portals'}
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold tracking-tight text-white">
              {isHi
                ? 'स्पष्ट अनुमतियां, लोकल प्रोसेसिंग और पारदर्शी यूज़र कंट्रोल।'
                : 'Clear permissions, local execution, and transparent user controls.'}
            </h2>
            <p className="mt-3 text-sm lg:text-[15px] leading-relaxed text-white/82">
              {isHi
                ? 'हर ऐप की अलग प्राइवेसी पॉलिसी, कस्टमर सपोर्ट FAQs और Google Play Account Deletion Portal यहाँ एक क्लिक में उपलब्ध हैं।'
                : 'Inspect dedicated privacy policies for all 10 Play Store releases, browse Customer Support FAQs, or submit a verified Account & Data Deletion request anytime.'}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#F5CC00] to-[#D8A900] text-[#000985] text-sm font-bold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap shadow-[0_10px_24px_-10px_rgba(245,204,0,0.5)]"
            >
              <FileText className="w-4 h-4 text-[#000985]" aria-hidden="true" />
              <span>{isHi ? 'प्राइवेसी डायरेक्टरी' : 'Privacy Policies Directory'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenLegal('support')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/18 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-4 h-4 text-[#F5CC00]" aria-hidden="true" />
              <span>{isHi ? 'सपोर्ट व FAQs' : 'Support & FAQs'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenLegal('deletion')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/18 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4 text-[#F5CC00]" aria-hidden="true" />
              <span>{isHi ? 'अकाउंट डिलीशन' : 'Account Deletion'}</span>
            </button>
          </div>
        </div>

        {/* Contact & Project Quote Two-Column Grid */}
        <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#162DB0]">
                {isHi
                  ? 'डायरेक्ट स्टूडियो डेस्क · फ़ोन, ईमेल व सहायता'
                  : 'Direct Studio Desk · Phone, Email & Support'}
              </p>
              <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#000985]">
                {isHi
                  ? 'बताएं कि आप कौन-सा ऐप बनवाना या पब्लिश करना चाहते हैं।'
                  : 'Tell us what you want to build or publish.'}
              </h2>
              <p className="mt-3 text-base text-[#3E4566] leading-relaxed">
                {isHi
                  ? 'रेडी-टू-पब्लिश ऐप, कस्टम Android/iOS/Unity ऐप, वेबसाइट या गेम (₹11,000/- से शुरू) तथा ऐप पब्लिशिंग सेवा के लिए सीधे भंवर जी से फ़ोन, WhatsApp या ईमेल पर संपर्क करें।'
                  : 'Reach out for Ready-to-Publish Apps, custom Android/iOS/Unity apps, websites & games (starting ₹11,000/-), App Publishing Services, or support for any Mehra Foundation app.'}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#EBEBEB]">
              {/* Direct Phone & WhatsApp Contact */}
              <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#EBEBEB] space-y-3">
                <div className="text-xs font-medium text-[#5A6282]">
                  {isHi
                    ? 'संपर्क व्यक्ति: भंवर जी · आधिकारिक फ़ोन व WhatsApp'
                    : 'Contact Person: Bhanwar Ji · Official Phone & WhatsApp'}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#000985] hover:text-[#162DB0] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#162DB0]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', STUDIO_CONTACT.phone)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#EBEBEB] text-xs font-semibold text-[#000985] hover:border-[#162DB0] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === 'phone' ? (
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
                <div className="pt-2 border-t border-[#EBEBEB]">
                  <a
                    href={getWhatsAppUrl(
                      isHi
                        ? 'नमस्ते मेहरा फाउंडेशन, मुझे आपके Android ऐप्स / डेवलपमेंट सेवाओं के बारे में बात करनी है।'
                        : 'Hello Mehra Foundation, I would like to inquire about your Android apps / development services.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#000985] to-[#162DB0] text-white text-xs font-semibold hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F5CC00]" aria-hidden="true" />
                    <span>
                      {isHi ? 'WhatsApp पर सीधा संदेश भेजें' : 'Send WhatsApp Message'}
                    </span>
                  </a>
                </div>
              </div>

              {/* Direct Email Contact */}
              <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#EBEBEB]">
                <div className="text-xs font-medium text-[#5A6282]">
                  {isHi ? 'आधिकारिक सपोर्ट व सेल्स ईमेल' : 'Official Support & Sales Email'}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#000985] hover:text-[#162DB0] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-[#162DB0] shrink-0" aria-hidden="true" />
                    <span className="truncate">{STUDIO_CONTACT.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', STUDIO_CONTACT.email)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#EBEBEB] text-xs font-semibold text-[#000985] hover:border-[#162DB0] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === 'email' ? (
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#EBEBEB]">
                  <div className="text-xs font-medium text-[#5A6282]">
                    {isHi ? 'मार्केटिंग पोर्टल' : 'Marketing Portal'}
                  </div>
                  <a
                    href={STUDIO_CONTACT.marketingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#162DB0] hover:text-[#000985] transition-colors"
                  >
                    <span className="font-mono text-xs">{STUDIO_CONTACT.marketingDomain}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
                <div className="p-5 rounded-xl bg-[#F6F6F7] border border-[#EBEBEB]">
                  <div className="text-xs font-medium text-[#5A6282]">Google Play Console</div>
                  <a
                    href={STUDIO_CONTACT.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[#162DB0] hover:text-[#000985] transition-colors"
                  >
                    <span>{isHi ? 'सभी ऐप्स देखें' : 'View Console Apps'}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EBEBEB] bg-white p-7 lg:p-9">
              {submittedRecord ? (
                <div className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-xl bg-[#000985] flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#F5CC00]" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#162DB0] font-mono tabular-nums">
                      {isHi ? 'अनुरोध दर्ज' : 'Inquiry Logged'} · Ref {submittedRecord.referenceId}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#000985]">
                      {isHi
                        ? `धन्यवाद, ${submittedRecord.name}। आपका संदेश तैयार है।`
                        : `Thank you, ${submittedRecord.name}. Your brief is ready.`}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E4566]">
                      {isHi ? (
                        <>
                          आपका अनुरोध{' '}
                          <span className="font-semibold text-[#000985]">
                            {submittedRecord.inquiryType}
                          </span>{' '}
                          के अंतर्गत{' '}
                          <span className="font-mono text-[#000985]">{submittedRecord.email}</span>{' '}
                          पर उत्तर हेतु तैयार है। आप नीचे क्लिक कर सीधे ईमेल भी भेज सकते हैं।
                        </>
                      ) : (
                        <>
                          We have prepared your request under{' '}
                          <span className="font-semibold text-[#000985]">
                            {submittedRecord.inquiryType}
                          </span>{' '}
                          for follow-up at{' '}
                          <span className="font-mono text-[#000985]">{submittedRecord.email}</span>.
                          You can also launch your email client directly with your details
                          pre-filled.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={getWhatsAppUrl(
                        `[${submittedRecord.referenceId}] ${submittedRecord.subject}\nName: ${submittedRecord.name}\nEmail: ${submittedRecord.email}\nInquiry: ${submittedRecord.inquiryType}\n\n${message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-[#000985] to-[#162DB0] text-white text-sm font-semibold hover:brightness-110 transition-all whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#F5CC00]" />
                      <span>{isHi ? 'WhatsApp पर भेजें' : 'Send on WhatsApp'}</span>
                    </a>

                    <a
                      href={`mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
                        `[${submittedRecord.referenceId}] ${submittedRecord.subject}`
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedRecord.name}\nEmail: ${submittedRecord.email}\nInquiry: ${submittedRecord.inquiryType}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F5CC00] text-[#000985] text-sm font-semibold hover:bg-[#FFE047] transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{isHi ? 'ईमेल क्लाइंट में खोलें' : 'Open in Email Client'}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 rounded-lg bg-[#EBEBEB] text-[#000985] text-sm font-semibold hover:bg-[#000985] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isHi ? 'नया संदेश भेजें' : 'Send Another Inquiry'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi ? 'आपका नाम' : 'Your Name'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={isHi ? 'उदा. आरव शर्मा' : 'e.g. Aarav Sharma'}
                        className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F6F6F7] text-[#0A0E2A] placeholder:text-[#5A6282] focus:bg-white transition-colors ${
                          errors.name ? 'border-red-600' : 'border-[#EBEBEB] focus:border-[#162DB0]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi ? 'ईमेल पता' : 'Email Address'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        className={`w-full px-4 py-2.5 text-sm rounded-lg border bg-[#F6F6F7] text-[#0A0E2A] placeholder:text-[#5A6282] focus:bg-white transition-colors ${
                          errors.email ? 'border-red-600' : 'border-[#EBEBEB] focus:border-[#162DB0]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi ? 'सेवा का प्रकार' : 'Engagement Type'}
                      </label>
                      <select
                        id="contact-type"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#EBEBEB] bg-[#F6F6F7] text-[#0A0E2A] focus:bg-white focus:border-[#162DB0] transition-colors"
                      >
                        {INQUIRY_TYPES.map((type) => (
                          <option key={type.value} value={type.value}>
                            {isHi ? type.hi : type.value}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#000985] mb-1.5"
                      >
                        {isHi
                          ? 'ऐप या प्रोजेक्ट संदर्भ (वैकल्पिक)'
                          : 'App or Project Reference (Optional)'}
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={
                          isHi ? 'उदा. Trackly सोर्स कोड लाइसेंस' : 'e.g. Trackly Source License'
                        }
                        className="w-full px-4 py-2.5 text-sm rounded-lg border border-[#EBEBEB] bg-[#F6F6F7] text-[#0A0E2A] placeholder:text-[#5A6282] focus:bg-white focus:border-[#162DB0] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#000985] mb-1.5"
                    >
                      {isHi ? 'प्रोजेक्ट विवरण या प्रश्न' : 'Project Scope or Question'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={
                        isHi
                          ? 'अपने Android ऐप की आवश्यकताएं, समय-सीमा या जिस कोडबेस को लाइसेंस लेना है उसका विवरण लिखें...'
                          : 'Share your target Android features, timeline, or which Mehra Foundation codebase you want to license...'
                      }
                      className={`w-full px-4 py-3 text-sm rounded-lg border bg-[#F6F6F7] text-[#0A0E2A] placeholder:text-[#5A6282] focus:bg-white transition-colors resize-y ${
                        errors.message
                          ? 'border-red-600'
                          : 'border-[#EBEBEB] focus:border-[#162DB0]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.message}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#5A6282]">
                      {isHi ? 'सीधा संपर्क: ' : 'Direct desk: '}
                      <span className="font-mono text-[#000985]">{STUDIO_CONTACT.phone}</span>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#000985] to-[#162DB0] text-white text-sm font-semibold hover:brightness-110 active:translate-y-px transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{isHi ? 'स्टूडियो को संदेश भेजें' : 'Send Studio Inquiry'}</span>
                      <ArrowRight className="w-4 h-4 text-[#F5CC00]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
