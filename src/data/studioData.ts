export type LanguageMode = 'both' | 'en' | 'hi';

export type AppCategoryKey =
  | 'all'
  | 'developer'
  | 'utilities'
  | 'lifestyle'
  | 'games';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface StudioApp {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  categoryKey: Exclude<AppCategoryKey, 'all'>;
  categoryLabel: BilingualText;
  packageId: string;
  playUrl: string;
  version: string;
  minSdk: string;
  targetSdk: string;
  sizeMb: string;
  installBadge?: BilingualText;
  pricingModel: BilingualText;
  privacyMode: BilingualText;
  summary: BilingualText;
  description: BilingualText;
  highlights: BilingualText[];
  privacyNotes: BilingualText[];
  image?: string;
  iconUrl: string;
  featured?: boolean;
  iconKey:
    | 'transfer'
    | 'intent'
    | 'package'
    | 'pixly'
    | 'dimmer'
    | 'farming'
    | 'game'
    | 'trackly'
    | 'glitch';
}

export interface StudioService {
  number: string;
  title: BilingualText;
  summary: BilingualText;
  deliverables: BilingualText[];
  proofMetric: string;
  proofContext: BilingualText;
}

export interface EngagementTier {
  id: string;
  title: BilingualText;
  cadence: BilingualText;
  price?: BilingualText;
  priceNote?: BilingualText;
  description: BilingualText;
  includes: BilingualText[];
  ctaLabel: BilingualText;
  recommended?: boolean;
}

export const STUDIO_CONTACT = {
  brand: 'Mehra Foundation',
  brandHi: 'मेहरा फाउंडेशन',
  contactPerson: {
    en: 'Bhanwar Ji',
    hi: 'भंवर जी',
  },
  startingPrice: '₹11,000/-',
  platforms: ['Android', 'iOS', 'Unity'] as const,
  tagline: {
    en: 'Professional Android, iOS & Unity App, Website & Game development, publishing services, and digital experiences engineered for modern users.',
    hi: 'आधुनिक उपयोगकर्ताओं के लिए प्रोफेशनल Android, iOS व Unity ऐप, वेबसाइट व गेम डेवलपमेंट और पब्लिशिंग सेवाएं।',
  },
  phone: '+91 7375975151',
  phoneHref: 'tel:+917375975151',
  whatsappNumber: '917375975151',
  email: 'mehrafoundation@outlook.com',
  webUrl: 'https://mehrafoundation.web.app',
  marketingUrl: 'https://mehrafoundation.vercel.app/',
  marketingDomain: 'mehrafoundation.vercel.app',
  playStoreUrl: 'https://play.google.com/store/apps/dev?id=7882651542675618933',
  developerId: '7882651542675618933',
  responseTime: {
    en: 'Within 24 business hours',
    hi: '24 कार्य घंटों के भीतर उत्तर',
  },
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    message ??
    'Hello Mehra Foundation, I visited your website and would like to connect regarding your Android apps / development services.';
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
}

export interface StudioFaq {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const STUDIO_FAQS: StudioFaq[] = [
  {
    id: 'faq-download',
    question: {
      en: 'Where can I safely download Mehra Foundation apps?',
      hi: 'मेहरा फाउंडेशन के सभी ऐप्स सुरक्षित रूप से कहाँ से डाउनलोड करें?',
    },
    answer: {
      en: 'All official releases are published directly on our Google Play Console developer profile (ID 7882651542675618933). Always install from Google Play to receive verified signed updates.',
      hi: 'हमारे सभी आधिकारिक ऐप्स Google Play Console डेवलपर प्रोफ़ाइल (ID 7882651542675618933) पर उपलब्ध हैं। सुरक्षित अपडेट के लिए हमेशा Google Play से ही इंस्टॉल करें।',
    },
  },
  {
    id: 'faq-file-transfer',
    question: {
      en: 'Does File Transfer+ upload my files to the internet or cloud?',
      hi: 'क्या File Transfer+ मेरी फ़ाइलें इंटरनेट या क्लाउड पर अपलोड करता है?',
    },
    answer: {
      en: 'No. File Transfer+ operates strictly over your local Wi-Fi network (LAN) between your Android device and Windows PC or another phone. Zero files are uploaded to external servers.',
      hi: 'नहीं। File Transfer+ पूरी तरह आपके लोकल Wi-Fi नेटवर्क पर काम करता है। आपकी कोई भी फ़ाइल किसी बाहरी सर्वर या क्लाउड पर अपलोड नहीं होती।',
    },
  },
  {
    id: 'faq-pro-restore',
    question: {
      en: 'How do I restore my Package Name Viewer PRO or Pixly PRO purchase?',
      hi: 'Package Name Viewer PRO या Pixly PRO की खरीद दोबारा कैसे रीस्टोर करें?',
    },
    answer: {
      en: 'Sign in to Google Play using the same Google account used during purchase. Paid standalone apps like Package Name Viewer PRO automatically stay unlocked across your Android devices.',
      hi: 'उसी Google अकाउंट से Play Store में लॉगिन करें जिससे आपने खरीद की थी। Package Name Viewer PRO जैसे पेड ऐप्स आपके सभी Android डिवाइस पर स्वतः अनलॉक रहते हैं।',
    },
  },
  {
    id: 'faq-source-code',
    question: {
      en: 'What is the starting price for a ready-to-publish app, website, or game?',
      hi: 'रेडी-टू-पब्लिश ऐप, वेबसाइट या गेम बनवाने की शुरुआती कीमत क्या है?',
    },
    answer: {
      en: 'Our minimum starting price for apps, websites, and games (Android, iOS & Unity) is ₹11,000/- with a transparent 50% advance and 50% after live launch model. Call Bhanwar Ji at +91 7375975151 or email mehrafoundation@outlook.com for a scope quote.',
      hi: 'हमारे ऐप, वेबसाइट और गेम्स (Android, iOS व Unity) की न्यूनतम शुरुआती कीमत ₹11,000/- है—50% एडवांस और 50% लाइव लॉन्च के बाद। कोटेशन के लिए भंवर जी से +91 7375975151 पर कॉल/WhatsApp करें या mehrafoundation@outlook.com पर ईमेल करें।',
    },
  },
  {
    id: 'faq-deletion',
    question: {
      en: 'How do I delete my app data or submit an account deletion request?',
      hi: 'मैं अपना ऐप डेटा या अकाउंट डिलीट करने का अनुरोध कैसे करूँ?',
    },
    answer: {
      en: 'Most Mehra Foundation apps store data strictly on your device—clearing app storage or uninstalling deletes it immediately. For optional synced data or support emails, use our Account Deletion Portal in the footer.',
      hi: 'अधिकांश ऐप्स का डेटा केवल आपके फ़ोन में रहता है जिसे ऐप अनइंस्टॉल करके तुरंत मिटाया जा सकता है। वैकल्पिक सिंक डेटा या सपोर्ट रिकॉर्ड मिटाने के लिए फ़ुटर में दिए Account Deletion Portal का उपयोग करें।',
    },
  },
];

export const HERO_VISUAL = '/src/assets/images/hero_mehra_studio_1796614703989.jpg';

export const CATEGORY_OPTIONS: { key: AppCategoryKey; label: BilingualText }[] = [
  { key: 'all', label: { en: 'All Releases', hi: 'सभी ऐप्स' } },
  { key: 'developer', label: { en: 'Developer Tools', hi: 'डेवलपर टूल्स' } },
  { key: 'utilities', label: { en: 'Utilities', hi: 'यूटिलिटी ऐप्स' } },
  { key: 'lifestyle', label: { en: 'Lifestyle & Guides', hi: 'लाइफस्टाइल व गाइड' } },
  { key: 'games', label: { en: 'AR & Casual Games', hi: 'AR और गेम्स' } },
];

export const STUDIO_METRICS = [
  {
    value: '10',
    label: { en: 'Google Play Releases', hi: 'गूगल प्ले ऐप्स' },
    detail: {
      en: 'Utilities, developer tools, AR & casual games',
      hi: 'यूटिलिटी, डेवलपर टूल्स, AR और कैज़ुअल गेम्स',
    },
  },
  {
    value: '100%',
    label: { en: 'On-Device Privacy', hi: 'ऑन-डिवाइस प्राइवेसी' },
    detail: {
      en: 'Local storage & LAN tools without cloud tracking',
      hi: 'लोकल स्टोरेज व Wi-Fi टूल्स, बिना अनावश्यक ट्रैकिंग',
    },
  },
  {
    value: 'API 35',
    label: { en: 'Play Store Ready', hi: 'प्ले स्टोर मानक' },
    detail: {
      en: 'Modern Kotlin, Material 3 & strict policy compliance',
      hi: 'आधुनिक Kotlin, Material 3 और Play नीति अनुपालन',
    },
  },
  {
    value: '₹11,000/-',
    label: { en: 'Starting Price', hi: 'न्यूनतम शुरुआती कीमत' },
    detail: {
      en: 'Apps, Websites & Games · We Build For: Android, iOS & Unity',
      hi: 'ऐप, वेबसाइट व गेम्स · Android, iOS और Unity डेवलपमेंट',
    },
  },
];

export const STUDIO_APPS: StudioApp[] = [
  {
    id: 'file-transfer-plus',
    name: {
      en: 'File Transfer+',
      hi: 'फ़ाइल ट्रांसफ़र+ (File Transfer+)',
    },
    subtitle: {
      en: 'Local Wi-Fi P2P & Windows Folder Bridge',
      hi: 'लोकल Wi-Fi P2P और Windows पीसी फ़ाइल शेयरिंग',
    },
    categoryKey: 'utilities',
    categoryLabel: { en: 'Utilities', hi: 'यूटिलिटी' },
    packageId: 'com.mf.filetransfer',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.filetransfer',
    version: 'v2.4.1',
    minSdk: 'Android 8.0 (API 26)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '8.4 MB',
    pricingModel: {
      en: 'Free · Optional PRO Upgrade',
      hi: 'मुफ़्त · वैकल्पिक PRO अपग्रेड',
    },
    privacyMode: {
      en: '100% Local Network — Zero Cloud Upload',
      hi: '100% लोकल नेटवर्क — कोई क्लाउड अपलोड नहीं',
    },
    summary: {
      en: 'High-speed peer-to-peer file sharing between Android devices and Windows PCs over local Wi-Fi without mobile data, cables, or cloud servers.',
      hi: 'बिना मोबाइल डेटा, केबल या क्लाउड सर्वर के लोकल Wi-Fi पर Android फ़ोन और Windows PC के बीच तेज़ गति से फ़ाइलें व फ़ोल्डर शेयर करें।',
    },
    description: {
      en: 'File Transfer+ turns any Android phone into a fast local network transfer bridge. Move large photo libraries, videos, APKs, and work archives directly to a Windows PC or another Android device at full LAN speeds, with built-in network folder access and resumable transfer queues.',
      hi: 'File Transfer+ आपके Android फ़ोन को तेज़ लोकल ट्रांसफ़र ब्रिज में बदल देता है। फ़ोटो लाइब्रेरी, वीडियो, APK और बड़े फ़ोल्डर बिना इंटरनेट खर्च किए सीधे Windows PC या दूसरे Android डिवाइस पर LAN स्पीड से भेजें।',
    },
    highlights: [
      {
        en: 'Direct Android-to-Windows and Android-to-Android local Wi-Fi transfers',
        hi: 'Android से Windows PC और Android-to-Android डायरेक्ट Wi-Fi ट्रांसफ़र',
      },
      {
        en: 'No external servers, account sign-ins, or file size restrictions',
        hi: 'कोई बाहरी सर्वर, अकाउंट लॉगिन या फ़ाइल साइज़ की सीमा नहीं',
      },
      {
        en: 'Live speed indicator with batch folder queuing and resume support',
        hi: 'लाइव ट्रांसफ़र स्पीड मॉनिटर और बैच फ़ोल्डर क्यू सपोर्ट',
      },
      {
        en: 'Material 3 light and dark UI engineered for low battery usage',
        hi: 'कम बैटरी खपत के साथ आधुनिक Material 3 लाइट और डार्क इंटरफ़ेस',
      },
    ],
    privacyNotes: [
      {
        en: 'All file transfers stay strictly within your local Wi-Fi router network.',
        hi: 'सभी फ़ाइल ट्रांसफ़र पूरी तरह आपके लोकल Wi-Fi नेटवर्क के भीतर रहते हैं।',
      },
      {
        en: 'No file names, media contents, or directory listings leave your devices.',
        hi: 'कोई भी फ़ाइल नाम या निजी डेटा बाहरी सर्वर पर नहीं भेजा जाता।',
      },
    ],
    image: '/src/assets/images/app_file_transfer_1796614702780.jpg',
    iconUrl: '/assets/aistudio/File_Transfer__66d48dec.webp',
    featured: true,
    iconKey: 'transfer',
  },
  {
    id: 'trackly-life-tracker',
    name: {
      en: 'Trackly: Personal Life Tracker',
      hi: 'ट्रैकली: पर्सनल लाइफ ट्रैकर (Trackly)',
    },
    subtitle: {
      en: 'Routines, Vehicle Logs, Warranties & Bill Reminders',
      hi: 'दिनचर्या, वाहन सर्विस लॉग, वारंटी और बिल रिमाइंडर',
    },
    categoryKey: 'lifestyle',
    categoryLabel: { en: 'Productivity & Lifestyle', hi: 'प्रोडक्टिविटी व लाइफस्टाइल' },
    packageId: 'com.mf.trackly',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.trackly',
    version: 'v1.8.0',
    minSdk: 'Android 8.0 (API 26)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '11.2 MB',
    pricingModel: {
      en: 'Free · Personal Organizer',
      hi: 'मुफ़्त · पर्सनल ऑर्गनाइज़र',
    },
    privacyMode: {
      en: 'Local Encrypted Hive Storage · Biometric Lock',
      hi: 'लोकल एन्क्रिप्टेड स्टोरेज · बायोमेट्रिक सुरक्षा',
    },
    summary: {
      en: 'All-in-one personal organizer to manage daily routines, vehicle servicing history, electronics warranties, bills, and recurring subscriptions.',
      hi: 'रोज़मर्रा की दिनचर्या, गाड़ी की सर्विसिंग, प्रोडक्ट वारंटी, बिजली-पानी के बिल और सब्सक्रिप्शन को एक ही सुरक्षित ऐप में ट्रैक करें।',
    },
    description: {
      en: 'Trackly consolidates life’s scattered reminders into a single calm, private workspace. Record car or bike service dates, scan warranty expiries, schedule recurring utility bills, and track personal habits—backed by encrypted on-device Hive storage with biometric lock protection and optional sync.',
      hi: 'Trackly आपके ज़रूरी घरेलू व व्यक्तिगत रिकॉर्ड को एक साफ़ और निजी डैशबोर्ड में समेटता है। कार/बाइक की सर्विसिंग तारीख़ें, गैजेट वारंटी की समय-सीमा, मासिक बिल और दैनिक आदतों के रिमाइंडर सेट करें—बायोमेट्रिक लॉक और एन्क्रिप्टेड लोकल स्टोरेज के साथ।',
    },
    highlights: [
      {
        en: 'Unified dashboard for routines, vehicle logs, warranties, and recurring bills',
        hi: 'दिनचर्या, वाहन रखरखाव, वारंटी और मासिक बिल के लिए एकीकृत डैशबोर्ड',
      },
      {
        en: 'Timely due-date alerts before warranties expire or bills fall overdue',
        hi: 'वारंटी समाप्त होने या बिल की अंतिम तिथि से पहले समय पर रिमाइंडर',
      },
      {
        en: 'Local encrypted database (Hive) with fingerprint/biometric lock',
        hi: 'फिंगरप्रिंट/बायोमेट्रिक लॉक के साथ सुरक्षित लोकल एन्क्रिप्टेड डेटाबेस',
      },
      {
        en: 'Clean expense summaries and optional personal cloud backup',
        hi: 'स्पष्ट खर्च सारांश और वैकल्पिक निजी बैकअप सुविधा',
      },
    ],
    privacyNotes: [
      {
        en: 'Personal schedules, receipts, and maintenance logs are encrypted locally on your handset.',
        hi: 'आपकी दिनचर्या, बिल और सर्विस रिकॉर्ड आपके फ़ोन में एन्क्रिप्ट होकर सुरक्षित रहते हैं।',
      },
      {
        en: 'Zero third-party data brokering or behavioral tracking.',
        hi: 'किसी भी तीसरे पक्ष के साथ व्यक्तिगत डेटा साझा नहीं किया जाता।',
      },
    ],
    image: '/src/assets/images/app_trackly_planner_1796615302770.jpg',
    iconUrl: '/assets/aistudio/Trackly_Personal_Life_Tracker_31575fe0.webp',
    featured: true,
    iconKey: 'trackly',
  },
  {
    id: 'glitch-ar-bug-shooter',
    name: {
      en: 'GLITCH: AR Bug Shooter',
      hi: 'ग्लिच: AR बग शूटर (GLITCH AR)',
    },
    subtitle: {
      en: 'Augmented Reality Sci-Fi Action Game (ARCore)',
      hi: 'ऑगमेंटेड रियलिटी (ARCore) साइ-फाई एक्शन गेम',
    },
    categoryKey: 'games',
    categoryLabel: { en: 'AR Action Game', hi: 'AR एक्शन गेम' },
    packageId: 'com.mf.glitch',
    playUrl: 'https://play.google.com/store/apps/dev?id=7882651542675618933',
    version: 'v1.4.2',
    minSdk: 'Android 9.0 (API 28 · ARCore)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '34.5 MB',
    pricingModel: {
      en: 'Free · Offline AR Action',
      hi: 'मुफ़्त · ऑफ़लाइन AR गेम',
    },
    privacyMode: {
      en: 'On-Device Camera AR Only — Never Recorded',
      hi: 'केवल ऑन-डिवाइस AR कैमरा — कोई वीडियो रिकॉर्डिंग नहीं',
    },
    summary: {
      en: 'Offline augmented reality first-person shooter powered by Google ARCore that turns your real room into a sci-fi arena overrun by cybernetic glitch bugs.',
      hi: 'Google ARCore द्वारा संचालित ऑफ़लाइन ऑगमेंटेड रियलिटी शूटर गेम, जो आपके असली कमरे को साइ-फाई युद्धक्षेत्र में बदलकर डिजिटल बग्स से लड़ने का रोमांच देता है।',
    },
    description: {
      en: 'GLITCH: AR Bug Shooter uses Google ARCore and spatial depth mapping to spawn waves of digital pests across real-world floors, walls, and desks. Move physically around your space to lock targets, dodge glitch swarms, and rack up combo streaks—playable completely offline.',
      hi: 'GLITCH: AR Bug Shooter आपके कमरे की सतहों और गहराई को पहचानकर असली दुनिया में डिजिटल ग्लिच बग्स की लहरें लाता है। कमरे में घूमकर निशाना साधें, कॉम्बो स्कोर बनाएं और बिना इंटरनेट के तेज़ AR एक्शन का अनुभव करें।',
    },
    highlights: [
      {
        en: 'Real-time Google ARCore surface and spatial depth tracking',
        hi: 'रीयल-टाइम Google ARCore सरफेस और डेप्थ ट्रैकिंग तकनीक',
      },
      {
        en: 'Escalating sci-fi glitch bug waves with crisp HUD targeting feedback',
        hi: 'रोमांचक साइ-फाई बग वेव्स और सटीक HUD टारगेटिंग सिस्टम',
      },
      {
        en: '100% offline gameplay — jump in anywhere without mobile data',
        hi: '100% ऑफ़लाइन गेमप्ले — बिना इंटरनेट कहीं भी खेलें',
      },
      {
        en: 'Tuned frame pacing and responsive haptic impact effects',
        hi: 'स्मूद फ्रेम-रेट और शानदार हैप्टिक वाइब्रेशन इफ़ेक्ट्स',
      },
    ],
    privacyNotes: [
      {
        en: 'Camera feed is processed strictly in memory by ARCore for gameplay; no photos or video are saved or uploaded.',
        hi: 'कैमरा फ़ीड का उपयोग केवल गेमप्ले के लिए ARCore द्वारा होता है; कोई फ़ोटो या वीडियो सेव या अपलोड नहीं होता।',
      },
      {
        en: 'High scores and progress stay stored locally on the device.',
        hi: 'हाई स्कोर और गेम प्रोग्रेस केवल आपके डिवाइस पर सुरक्षित रहते हैं।',
      },
    ],
    image: '/src/assets/images/app_glitch_ar_game_1796615303485.jpg',
    iconUrl: '/assets/aistudio/GLITCH_AR_Bug_Shooter_8cb9dc1f.webp',
    featured: true,
    iconKey: 'glitch',
  },
  {
    id: 'intent-launcher',
    name: {
      en: 'Intent Launcher & Deep Link',
      hi: 'इंटेंट लॉन्चर व डीप लिंक (Intent Launcher)',
    },
    subtitle: {
      en: 'Android URI Scheme, Action & Intent Debugger',
      hi: 'Android URI स्कीम, एक्शन और इंटेंट डीबगर टूल',
    },
    categoryKey: 'developer',
    categoryLabel: { en: 'Developer Tools', hi: 'डेवलपर टूल' },
    packageId: 'com.mf.intent_launcher',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.intent_launcher',
    version: 'v1.9.0',
    minSdk: 'Android 8.0 (API 26)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '5.1 MB',
    pricingModel: {
      en: 'Free · Developer Utility',
      hi: 'मुफ़्त · डेवलपर यूटिलिटी',
    },
    privacyMode: {
      en: 'Offline On-Device Execution',
      hi: 'ऑफ़लाइन ऑन-डिवाइस निष्पादन',
    },
    summary: {
      en: 'Power-user developer tool to build, trigger, and debug custom Android URI schemes, App Links, explicit/implicit intents, flags, and extras right on device.',
      hi: 'Android डेवलपर्स और QA टेस्टर्स के लिए कस्टम URI स्कीम, डीप लिंक्स, इंटेंट एक्शन, कैटेगरी और एक्स्ट्राज़ को सीधे फ़ोन पर टेस्ट करने का तेज़ टूल।',
    },
    description: {
      en: 'Skip repetitive ADB command cycles when testing navigation flows. Intent Launcher & Deep Link lets Android engineers and QA testers compose full intents with typed extras, MIME types, flags, and component targets, and save reusable presets for fast regression checks.',
      hi: 'डीप-लिंक टेस्टिंग के लिए बार-बार ADB कमांड टाइप करने की झंझट खत्म करें। इस ऐप से आप एक्शन, डेटा URI, फ़्लैग्स और टाइप्ड एक्स्ट्राज़ के साथ Android इंटेंट बनाकर तुरंत चला सकते हैं और प्रीसेट सेव कर सकते हैं।',
    },
    highlights: [
      {
        en: 'Launch explicit & implicit Android intents with custom extras and flags',
        hi: 'कस्टम एक्स्ट्राज़ और फ़्लैग्स के साथ एक्सप्लिसिट व इम्प्लिसिट इंटेंट चलाएं',
      },
      {
        en: 'Instant testing for App Links, custom URI schemes, and MIME handlers',
        hi: 'App Links, कस्टम URI स्कीम और MIME हैंडलर्स की तुरंत जांच',
      },
      {
        en: 'Save and replay QA test presets without needing a laptop or ADB cable',
        hi: 'लैपटॉप या ADB केबल के बिना सेव किए गए QA प्रीसेट दोबारा चलाएं',
      },
      {
        en: 'Clean syntax-highlighted payload view with clear error diagnostics',
        hi: 'साफ़ सिंटैक्स व्यू और तुरंत एरर डायग्नोस्टिक्स',
      },
    ],
    privacyNotes: [
      {
        en: 'Core intent launching runs completely offline without sending diagnostics externally.',
        hi: 'मुख्य इंटेंट टेस्टिंग पूरी तरह ऑफ़लाइन चलती है और कोई लॉग बाहर नहीं भेजा जाता।',
      },
      {
        en: 'Saved URI and intent presets remain strictly inside local app storage.',
        hi: 'सेव किए गए डीप-लिंक प्रीसेट केवल आपके फ़ोन में रहते हैं।',
      },
    ],
    image: '/src/assets/images/app_dev_utilities_1796614706643.jpg',
    iconUrl: '/assets/aistudio/Intent_Launcher___Deep_Link_01dc0d17.webp',
    featured: true,
    iconKey: 'intent',
  },
  {
    id: 'pixly-wallpapers',
    name: {
      en: 'Pixly - 4K Wallpapers & Art',
      hi: 'पिक्सली - 4K वॉलपेपर व आर्ट (Pixly)',
    },
    subtitle: {
      en: 'Curated HD, 4K & 8K AMOLED Wallpaper Library',
      hi: 'AMOLED स्क्रीन के लिए चुनिंदा HD, 4K और 8K वॉलपेपर',
    },
    categoryKey: 'lifestyle',
    categoryLabel: { en: 'Personalization', hi: 'पर्सनलाइज़ेशन' },
    packageId: 'com.mf.pixly',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.pixly',
    version: 'v3.2.0',
    minSdk: 'Android 8.0 (API 26)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '7.2 MB',
    pricingModel: {
      en: 'Freemium · PRO Ad-Free',
      hi: 'मुफ़्त · PRO विज्ञापन-मुक्त',
    },
    privacyMode: {
      en: 'No Account Required · Lightweight Cache',
      hi: 'लॉगिन की आवश्यकता नहीं · हल्का कैश',
    },
    summary: {
      en: 'Curated collection of ultra-sharp HD, QHD, 4K, and 8K wallpapers tuned for AMOLED displays with fluid search, dark mode, and one-tap apply.',
      hi: 'AMOLED और हाई-रिज़ॉल्यूशन डिस्प्ले के लिए चुनिंदा 4K व 8K वॉलपेपर, तेज़ लाइव सर्च, डार्क मोड और वन-टैप होम/लॉक स्क्रीन सेटअप के साथ।',
    },
    description: {
      en: 'Pixly delivers high-resolution architectural, minimal, nature, and deep-black AMOLED artwork without cluttered social feeds. Smart resolution scaling fits your phone’s aspect ratio cleanly while keeping memory usage low.',
      hi: 'Pixly बिना किसी अनावश्यक फ़ीड के उच्च-गुणवत्ता वाले मिनिमल, एब्सट्रैक्ट और डार्क AMOLED वॉलपेपर देता है। स्मार्ट रिज़ॉल्यूशन स्केलिंग आपके फ़ोन स्क्रीन के हिसाब से बिल्कुल क्रिस्प वॉलपेपर सेट करती है।',
    },
    highlights: [
      {
        en: 'Crisp HD, QHD, 4K, and 8K collections tuned for AMOLED contrast',
        hi: 'AMOLED कॉन्ट्रास्ट के लिए तैयार HD, 4K और 8K वॉलपेपर कलेक्शन',
      },
      {
        en: 'One-tap apply to Home Screen, Lock Screen, or Both',
        hi: 'होम स्क्रीन, लॉक स्क्रीन या दोनों पर एक टैप में लागू करें',
      },
      {
        en: 'Fast category filtering, color search, and local favorites shelf',
        hi: 'तेज़ कैटेगरी फ़िल्टर, लाइव सर्च और ऑफ़लाइन पसंदीदा सेक्शन',
      },
      {
        en: 'Native Material 3 Dark Mode with smooth zero-lag scrolling',
        hi: 'लैग-फ्री स्क्रॉलिंग और सुंदर Material 3 डार्क मोड',
      },
    ],
    privacyNotes: [
      {
        en: 'Browse, download, and apply wallpapers with zero sign-up or personal profile required.',
        hi: 'वॉलपेपर देखने और सेट करने के लिए किसी साइन-अप या व्यक्तिगत प्रोफ़ाइल की ज़रूरत नहीं।',
      },
      {
        en: 'Saved favorites are stored directly on your device.',
        hi: 'आपके पसंदीदा वॉलपेपर सीधे आपके डिवाइस में सेव रहते हैं।',
      },
    ],
    image: '/src/assets/images/app_pixly_visuals_1796614705640.jpg',
    iconUrl: '/assets/aistudio/Pixly_0e02220c.webp',
    featured: true,
    iconKey: 'pixly',
  },
  {
    id: 'bakri-palan',
    name: {
      en: 'Bakri Palan - Goat Farming',
      hi: 'बकरी पालन - गोट फ़ार्मिंग गाइड',
    },
    subtitle: {
      en: 'Breed Directory, Health Care & Farm Record Tool',
      hi: 'नस्ल जानकारी, टीकाकरण चार्ट, चारा और फ़ार्म रिकॉर्ड',
    },
    categoryKey: 'lifestyle',
    categoryLabel: { en: 'Agriculture & Guide', hi: 'कृषि एवं व्यवसाय गाइड' },
    packageId: 'com.bakri.palan',
    playUrl: 'https://play.google.com/store/apps/details?id=com.bakri.palan',
    version: 'v2.1.2',
    minSdk: 'Android 7.0 (API 24)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '9.1 MB',
    installBadge: {
      en: '10,000+ Downloads',
      hi: '10,000+ डाउनलोड्स',
    },
    pricingModel: {
      en: 'Free · Offline Reference',
      hi: 'मुफ़्त · ऑफ़लाइन गाइड',
    },
    privacyMode: {
      en: 'Offline Ready · Local Farm Records',
      hi: 'ऑफ़लाइन उपयोगी · लोकल फ़ार्म डेटा',
    },
    summary: {
      en: 'Trusted Indian goat-farming companion with 10,000+ downloads—covering commercial breeds, feed nutrition, vaccination schedules, shelter design, and herd logs.',
      hi: '10,000+ किसानों द्वारा उपयोग की जाने वाली संपूर्ण बकरी पालन गाइड—जिसमें प्रमुख भारतीय नस्लें, संतुलित आहार, टीकाकरण कैलेंडर, शेड निर्माण और फ़ार्म प्रबंधन शामिल हैं।',
    },
    description: {
      en: 'Built specifically for rural entrepreneurs and commercial livestock farmers across India. Access practical breed comparisons (Sirohi, Barbari, Jamunapari, Boer, Osmanabadi), seasonal disease care checklists, and herd management notes—working reliably even without continuous internet.',
      hi: 'भारतीय पशुपालकों और नए कृषि उद्यमियों के लिए विशेष रूप से तैयार। सिरोही, बरबरी, जमुनापारी, बोअर जैसी नस्लों की तुलना, मौसमी रोग बचाव, टीकाकरण समय-सारणी और व्यावसायिक मुनाफ़ा गणना की सटीक जानकारी बिना लगातार इंटरनेट के भी उपलब्ध है।',
    },
    highlights: [
      {
        en: 'Detailed Indian & commercial breed profiles with weight and milk-yield data',
        hi: 'प्रमुख भारतीय व व्यावसायिक बकरी नस्लों की विस्तृत प्रोफ़ाइल और उत्पादन जानकारी',
      },
      {
        en: 'Seasonal vaccination calendar and primary health-care checklists',
        hi: 'मौसमी टीकाकरण कैलेंडर और प्राथमिक स्वास्थ्य देखभाल गाइड',
      },
      {
        en: 'Feed ration planning, housing layouts, and farm economics references',
        hi: 'दाना-चारा संतुलन, आवास निर्माण और व्यवसाय योजना की व्यावहारिक जानकारी',
      },
      {
        en: 'Designed for smooth offline use in low-connectivity rural regions',
        hi: 'कम नेटवर्क वाले ग्रामीण क्षेत्रों में भी आसानी से ऑफ़लाइन चलने योग्य',
      },
    ],
    privacyNotes: [
      {
        en: 'Herd notes and farm records stay stored locally on the user’s phone.',
        hi: 'आपके फ़ार्म रिकॉर्ड और नोट्स पूरी तरह आपके फ़ोन में सुरक्षित रहते हैं।',
      },
      {
        en: 'No personal banking or identity documents are requested.',
        hi: 'कोई भी व्यक्तिगत पहचान या बैंकिंग दस्तावेज़ नहीं मांगा जाता।',
      },
    ],
    iconUrl: '/assets/aistudio/Bakri_Palan_-_Goat_Farming_687856e9.webp',
    iconKey: 'farming',
  },
  {
    id: 'package-name-viewer',
    name: {
      en: 'Package Name Viewer',
      hi: 'पैकेज नेम व्यूअर (Package Name Viewer)',
    },
    subtitle: {
      en: 'Instant Installed & System App Package Inspector',
      hi: 'इंस्टॉल्ड व सिस्टम ऐप्स का पैकेज नाम और SDK इंस्पेक्टर',
    },
    categoryKey: 'developer',
    categoryLabel: { en: 'Developer Tools', hi: 'डेवलपर टूल' },
    packageId: 'com.mf.package_name_viewer',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.package_name_viewer',
    version: 'v2.6.3',
    minSdk: 'Android 7.0 (API 24)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '4.1 MB',
    pricingModel: {
      en: 'Free · Standard Edition',
      hi: 'मुफ़्त · स्टैंडर्ड संस्करण',
    },
    privacyMode: {
      en: 'Local Inspection Only · Zero Data Upload',
      hi: 'केवल लोकल जांच · कोई डेटा अपलोड नहीं',
    },
    summary: {
      en: 'Lightweight utility for Android developers and power users to search installed user and system apps, inspect Min/Target SDKs, and copy package IDs in one tap.',
      hi: 'Android डेवलपर्स और पावर यूज़र्स के लिए हल्का टूल—जिससे इंस्टॉल्ड और सिस्टम ऐप्स के पैकेज नेम, वर्ज़न और SDK विवरण एक टैप में कॉपी किए जा सकते हैं।',
    },
    description: {
      en: 'Quickly find exact Android application IDs for ADB scripts, automation profiles, or MDM allowlists. Filter cleanly between user-installed and system apps with live instant search and clean Material Design cards.',
      hi: 'ADB कमांड, ऑटोमेशन स्क्रिप्ट या टेस्टिंग के लिए किसी भी ऐप का सटीक पैकेज नाम तुरंत खोजें। यूज़र और सिस्टम ऐप्स को अलग-अलग फ़िल्टर करें और लाइव सर्च से सेकंडों में विवरण देखें।',
    },
    highlights: [
      {
        en: 'Instant live search across all user and system packages',
        hi: 'सभी यूज़र और सिस्टम ऐप्स में तुरंत लाइव सर्च',
      },
      {
        en: 'One-tap copy for package IDs, version codes, and SDK targets',
        hi: 'पैकेज ID, वर्ज़न कोड और SDK विवरण एक टैप में कॉपी करें',
      },
      {
        en: 'Direct shortcut to Android App Info and Play Store listing',
        hi: 'सीधे Android App Info और Play Store पेज खोलने की सुविधा',
      },
      {
        en: 'Ultra-lightweight under-5MB footprint with Dark Mode',
        hi: '5MB से कम साइज़ और साफ़ डार्क मोड सपोर्ट',
      },
    ],
    privacyNotes: [
      {
        en: 'Uses QUERY_ALL_PACKAGES strictly to display installed app identifiers on your screen.',
        hi: 'QUERY_ALL_PACKAGES अनुमति का उपयोग केवल आपके स्क्रीन पर ऐप विवरण दिखाने हेतु होता है।',
      },
      {
        en: 'Your installed app list is never uploaded or shared.',
        hi: 'आपके फ़ोन के ऐप्स की सूची कभी अपलोड या साझा नहीं की जाती।',
      },
    ],
    iconUrl: '/assets/aistudio/Package_Name_Viewer_7170bfbc.webp',
    iconKey: 'package',
  },
  {
    id: 'package-name-viewer-pro',
    name: {
      en: 'Package Name Viewer PRO',
      hi: 'पैकेज नेम व्यूअर PRO (Ad-Free)',
    },
    subtitle: {
      en: 'Ad-Free Developer Edition with Bulk Export & Deep Metadata',
      hi: 'विज्ञापन-मुक्त PRO संस्करण, बल्क एक्सपोर्ट और गहन SDK डेटा',
    },
    categoryKey: 'developer',
    categoryLabel: { en: 'Developer Tools · PRO', hi: 'डेवलपर टूल · PRO' },
    packageId: 'com.mf.package_name_viewer_pro',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.package_name_viewer_pro',
    version: 'v2.6.3 PRO',
    minSdk: 'Android 7.0 (API 24)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '4.3 MB',
    pricingModel: {
      en: 'Paid PRO · 100% Ad-Free',
      hi: 'पेड PRO · 100% विज्ञापन-मुक्त',
    },
    privacyMode: {
      en: 'Zero Ads · Zero Telemetry · Offline',
      hi: 'कोई विज्ञापन नहीं · कोई ट्रैकिंग नहीं · ऑफ़लाइन',
    },
    summary: {
      en: 'Dedicated ad-free PRO build for QA engineers and MDM admins—adding bulk CSV/JSON package list exports, full manifest metadata, and zero network footprint.',
      hi: 'QA इंजीनियर्स और डेवलपर्स के लिए पूर्णतः विज्ञापन-मुक्त PRO संस्करण—जिसमें बल्क CSV/JSON एक्सपोर्ट, विस्तृत SDK मेटाडेटा और 100% ऑफ़लाइन कार्यक्षमता मिलती है।',
    },
    description: {
      en: 'Package Name Viewer PRO removes all advertising SDKs for an ultra-fast, distraction-free developer workflow. Audit entire test devices in seconds, inspect Target/Min SDK levels and install timestamps, and export structured CSV or JSON reports for enterprise QA logs.',
      hi: 'Package Name Viewer PRO बिना किसी विज्ञापन SDK के सुपर-फास्ट डेवलपर अनुभव देता है। पूरे डिवाइस के ऐप्स का ऑडिट करें, Min/Target SDK और इंस्टॉल विवरण देखें, और एक क्लिक में CSV/JSON रिपोर्ट एक्सपोर्ट करें।',
    },
    highlights: [
      {
        en: '100% ad-free workspace with zero ad SDK dependencies',
        hi: 'पूरी तरह विज्ञापन-मुक्त और हल्का डेवलपर इंटरफ़ेस',
      },
      {
        en: 'Bulk export installed app inventory to CSV or JSON for QA & MDM audits',
        hi: 'QA और MDM ऑडिट के लिए ऐप्स की सूची CSV या JSON में एक्सपोर्ट करें',
      },
      {
        en: 'Inspect Min SDK, Target SDK, version code, and install/update timestamps',
        hi: 'Min SDK, Target SDK, वर्ज़न कोड और अपडेट समय की सटीक जानकारी',
      },
      {
        en: 'One-tap ADB copy presets for instant command-line workflows',
        hi: 'तुरंत टर्मिनल उपयोग के लिए वन-टैप ADB कॉपी विकल्प',
      },
    ],
    privacyNotes: [
      {
        en: 'Operates 100% offline with zero ad trackers or analytics.',
        hi: '100% ऑफ़लाइन कार्य करता है—न कोई विज्ञापन ट्रैकर, न कोई एनालिटिक्स।',
      },
      {
        en: 'Exported CSV/JSON files are saved only where you choose.',
        hi: 'एक्सपोर्ट की गई CSV/JSON फ़ाइलें केवल आपके चुने स्थान पर सेव होती हैं।',
      },
    ],
    iconUrl: '/assets/aistudio/Package_Name_Viewer_PRO_b4101264.webp',
    iconKey: 'package',
  },
  {
    id: 'dimmer-night-overlay',
    name: {
      en: 'Dimmer: Night Screen Overlay',
      hi: 'डिमर: नाइट स्क्रीन ओवरले (Dimmer)',
    },
    subtitle: {
      en: 'Ad-Free Sub-Zero Brightness & Warm Eye Comfort Filter',
      hi: 'विज्ञापन-मुक्त नाइट स्क्रीन डिमिंग व आई-केयर फ़िल्टर',
    },
    categoryKey: 'utilities',
    categoryLabel: { en: 'Utilities · Eye Care', hi: 'यूटिलिटी · आई-केयर' },
    packageId: 'com.mf.dimmer',
    playUrl: 'https://play.google.com/store/apps/details?id=com.mf.dimmer',
    version: 'v1.7.4',
    minSdk: 'Android 8.0 (API 26)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '3.6 MB',
    pricingModel: {
      en: 'Free · Ad-Free Utility',
      hi: 'मुफ़्त · विज्ञापन-मुक्त टूल',
    },
    privacyMode: {
      en: '100% Offline · Zero Data Collection',
      hi: '100% ऑफ़लाइन · शून्य डेटा संग्रह',
    },
    summary: {
      en: 'Clean, ad-free screen dimming utility that lowers brightness below system minimums and adds a warm amber filter for comfortable late-night reading.',
      hi: 'रात में आरामदायक पढ़ाई के लिए साफ़ व विज्ञापन-मुक्त स्क्रीन डिमर—जो सिस्टम की न्यूनतम ब्राइटनेस से भी नीचे रोशनी कम करता है और आँखों को आराम देता है।',
    },
    description: {
      en: 'Standard Android brightness sliders often remain harsh in dark bedrooms. Dimmer applies a lightweight, battery-friendly screen tint with adjustable opacity, warm night presets, a Quick Settings tile, and a built-in safety floor so your display never turns completely black.',
      hi: 'अंधेरे कमरे में फ़ोन की सबसे कम ब्राइटनेस भी आँखों में चुभ सकती है। Dimmer एक हल्का और बैटरी-अनुकूल नाइट ओवरले लगाता है, जिसे आप क्विक सेटिंग्स टाइल से एक टैप में चालू/बंद कर सकते हैं—सेफ्टी लिमिट के साथ ताकि स्क्रीन कभी पूरी काली न हो।',
    },
    highlights: [
      {
        en: 'Smooth sub-zero brightness control beyond Android system limits',
        hi: 'Android सिस्टम सीमा से नीचे स्मूद स्क्रीन ब्राइटनेस नियंत्रण',
      },
      {
        en: 'Adjustable warm amber night filter to reduce harsh blue-light glare',
        hi: 'नीली रोशनी कम करने के लिए एडजस्टेबल वॉर्म एम्बर फ़िल्टर',
      },
      {
        en: 'Quick Settings tile and persistent notification toggle for 1-tap access',
        hi: 'तुरंत ऑन/ऑफ़ के लिए क्विक सेटिंग्स टाइल और नोटिफिकेशन कंट्रोल',
      },
      {
        en: 'Built-in safety floor prevents accidental pitch-black lockout',
        hi: 'अचानक स्क्रीन पूरी काली होने से बचाने के लिए सेफ्टी थ्रेशहोल्ड',
      },
    ],
    privacyNotes: [
      {
        en: 'Overlay permission is used strictly to dim display luminance; never reads text or screen content.',
        hi: 'ओवरले अनुमति केवल स्क्रीन की चमक कम करने के लिए है; यह कभी स्क्रीन टेक्स्ट नहीं पढ़ता।',
      },
      {
        en: 'Runs completely offline with zero ads and minimal battery impact.',
        hi: 'बिना इंटरनेट और बिना विज्ञापनों के न्यूनतम बैटरी खर्च पर चलता है।',
      },
    ],
    iconUrl: '/assets/aistudio/Dimmer_Night_Screen_Overlay_536e22b2.webp',
    iconKey: 'dimmer',
  },
  {
    id: 'tic-tac-toe-classic',
    name: {
      en: 'Tic Tac Toe - Classic Match',
      hi: 'टिक टैक टो - क्लासिक मैच (Tic Tac Toe)',
    },
    subtitle: {
      en: 'Modern 3×3 Strategy Board · Smart AI & Pass-and-Play',
      hi: 'आधुनिक 3×3 बोर्ड गेम · स्मार्ट AI और 2-प्लेयर मोड',
    },
    categoryKey: 'games',
    categoryLabel: { en: 'Casual & Puzzle', hi: 'कैज़ुअल व पज़ल गेम' },
    packageId: 'com.mf.tictactoe',
    playUrl: 'https://play.google.com/store/apps/dev?id=7882651542675618933',
    version: 'v1.5.0',
    minSdk: 'Android 7.0 (API 24)',
    targetSdk: 'Android 15 (API 35)',
    sizeMb: '4.8 MB',
    pricingModel: {
      en: 'Free · Offline Casual Game',
      hi: 'मुफ़्त · ऑफ़लाइन कैज़ुअल गेम',
    },
    privacyMode: {
      en: 'Offline Play · Family Friendly',
      hi: 'ऑफ़लाइन गेम · सभी आयु वर्ग के लिए',
    },
    summary: {
      en: 'Clean, fast-loading classic 3×3 Tic Tac Toe with calibrated single-player AI difficulty levels and crisp local two-player pass-and-play.',
      hi: 'तेज़ लोडिंग और साफ़ डिज़ाइन वाला क्लासिक 3×3 टिक टैक टो गेम—स्मार्ट सिंगल-प्लेयर AI और दोस्तों के साथ लोकल 2-प्लेयर पास-एंड-प्ले मोड के साथ।',
    },
    description: {
      en: 'A crisp modern rendition of the timeless X-and-O board game. Challenge calibrated AI opponents ranging from casual practice to unbeatable minimax logic, or play head-to-head with friends and family on one device with score streak tracking.',
      hi: 'क्लासिक X और O बोर्ड गेम का आधुनिक और हल्का रूप। आसान से लेकर अजेय Minimax AI स्तरों के खिलाफ़ खेलें या एक ही फ़ोन पर परिवार व दोस्तों के साथ स्कोर स्ट्रीक ट्रैकिंग के साथ मुकाबला करें।',
    },
    highlights: [
      {
        en: 'Three calibrated AI modes including unbeatable Minimax difficulty',
        hi: 'तीन AI स्तर जिनमें चुनौतीपूर्ण अजेय Minimax मोड शामिल है',
      },
      {
        en: 'Local 2-player pass-and-play with live round scoreboards',
        hi: 'लाइव स्कोरबोर्ड के साथ लोकल 2-प्लेयर पास-एंड-प्ले मोड',
      },
      {
        en: 'Lightweight sub-5MB install with responsive touch haptics',
        hi: '5MB से कम साइज़ और स्मूद 60fps एनीमेशन व हैप्टिक फ़ीडबैक',
      },
      {
        en: 'Plays completely offline with no account sign-in needed',
        hi: 'बिना लॉगिन और बिना इंटरनेट के कभी भी खेलें',
      },
    ],
    privacyNotes: [
      {
        en: '100% offline gameplay suitable for all age groups.',
        hi: 'सभी आयु वर्ग के लिए उपयुक्त, पूरी तरह ऑफ़लाइन गेमप्ले।',
      },
      {
        en: 'Match scores are stored strictly on your local device.',
        hi: 'मैच के स्कोर केवल आपके डिवाइस पर सहेजे जाते हैं।',
      },
    ],
    iconUrl: '/assets/aistudio/Tic_Tac_Toe_36492988.webp',
    iconKey: 'game',
  },
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    number: '01.',
    title: {
      en: 'Custom Android App & Game Engineering',
      hi: 'कस्टम Android ऐप और गेम डेवलपमेंट',
    },
    summary: {
      en: 'End-to-end native Android development in Kotlin, Java, Flutter, and Jetpack Compose—engineered for fast cold starts, strict battery efficiency, and clean Material 3 interaction.',
      hi: 'Kotlin, Java, Flutter और Jetpack Compose में संपूर्ण Android ऐप व गेम निर्माण—तेज़ परफॉर्मेंस, कम बैटरी खपत और आधुनिक Material 3 डिज़ाइन के साथ।',
    },
    deliverables: [
      {
        en: 'Native Android utilities, developer tools, AR & casual games',
        hi: 'नेटिव Android यूटिलिटी, डेवलपर टूल्स, AR और कैज़ुअल गेम्स',
      },
      {
        en: 'Material 3 adaptive light/dark UI & offline-first local storage',
        hi: 'Material 3 लाइट/डार्क इंटरफ़ेस और ऑफ़लाइन-फर्स्ट लोकल स्टोरेज',
      },
      {
        en: 'AdMob, Play Billing PRO upgrades & crash-free release QA',
        hi: 'AdMob, Play Billing PRO अपग्रेड और क्रैश-फ्री रिलीज़ टेस्टिंग',
      },
    ],
    proofMetric: '< 10 MB',
    proofContext: {
      en: 'Average APK size across our published Android utility releases',
      hi: 'हमारे प्रकाशित यूटिलिटी ऐप्स का औसत हल्का APK साइज़',
    },
  },
  {
    number: '02.',
    title: {
      en: 'Turnkey App & Game Source Code Sales',
      hi: 'रेडीमेड ऐप और गेम सोर्स कोड लाइसेंसिंग',
    },
    summary: {
      en: 'Skip months of boilerplate by acquiring clean, production-tested Android codebases ready for brand reskinning, feature extension, and Play Store launch.',
      hi: 'महीनों की शुरुआती कोडिंग बचाएं—प्रोडक्शन-टेस्टेड Android सोर्स कोड प्राप्त करें जो री-ब्रांडिंग और तुरंत Google Play लॉन्च के लिए तैयार हैं।',
    },
    deliverables: [
      {
        en: 'Complete Android Studio Gradle project & modular source code',
        hi: 'संपूर्ण Android Studio प्रोजेक्ट और साफ़ मॉड्यूलर सोर्स कोड',
      },
      {
        en: 'Package-ID rename checklist, asset guide & monetization hooks',
        hi: 'पैकेज ID बदलने की गाइड, एसेट सेटअप और मोनेटाइज़ेशन हुक्स',
      },
      {
        en: 'Optional white-label branding & custom feature add-ons',
        hi: 'वैकल्पिक व्हाइट-लेबल ब्रांडिंग और कस्टम फ़ीचर कस्टमाइज़ेशन',
      },
    ],
    proofMetric: '48 hr',
    proofContext: {
      en: 'Standard turnaround for audited codebase handover & setup documentation',
      hi: 'ऑडिट किए गए सोर्स कोड और सेटअप डॉक्यूमेंटेशन की मानक डिलीवरी अवधि',
    },
  },
  {
    number: '03.',
    title: {
      en: 'Google Play Publishing & Compliance Support',
      hi: 'Google Play पब्लिशिंग और पॉलिसी अनुपालन',
    },
    summary: {
      en: 'Navigate Google Play Console requirements without rejections—from Target SDK 35 upgrades and Data Safety declarations to closed-testing preparation and store assets.',
      hi: 'Google Play Console रिजेक्शन से बचें—Target SDK 35 अपग्रेड, Data Safety फॉर्म, क्लोज़्ड टेस्टिंग और स्टोर लिस्टिंग के लिए संपूर्ण मार्गदर्शन।',
    },
    deliverables: [
      {
        en: 'AAB signing, target SDK 35 migration & permission audits',
        hi: 'AAB साइनिंग, Target SDK 35 माइग्रेशन और अनुमति ऑडिट',
      },
      {
        en: 'Privacy Policy hosting, Data Safety form mapping & store copy',
        hi: 'प्राइवेसी पॉलिसी होस्टिंग, Data Safety फॉर्म और स्टोर कॉपी',
      },
      {
        en: 'Release rollout planning for solo developers and startups',
        hi: 'इंडिपेंडेंट डेवलपर्स और स्टार्टअप्स के लिए रिलीज़ रोलआउट सहायता',
      },
    ],
    proofMetric: 'API 35',
    proofContext: {
      en: 'Full alignment with latest Google Play target SDK and policy rules',
      hi: 'नवीनतम Google Play Target SDK और नीति नियमों के पूर्ण अनुरूप',
    },
  },
  {
    number: '04.',
    title: {
      en: 'Privacy-First Utility Architecture',
      hi: 'प्राइवेसी-फर्स्ट यूटिलिटी आर्किटेक्चर',
    },
    summary: {
      en: 'We engineer software that respects end-user devices—favoring local LAN transfers, encrypted on-device databases, and zero dark-pattern permissions.',
      hi: 'हम ऐसे सॉफ्टवेयर बनाते हैं जो उपयोगकर्ता की निजता का सम्मान करें—लोकल Wi-Fi ट्रांसफ़र, एन्क्रिप्टेड ऑन-डिवाइस डेटा और न्यूनतम अनुमतियों के साथ।',
    },
    deliverables: [
      {
        en: 'Local-only processing architectures with minimal permission scopes',
        hi: 'न्यूनतम अनुमतियों के साथ लोकल-ओनली प्रोसेसिंग आर्किटेक्चर',
      },
      {
        en: 'Transparent per-app privacy disclosures & Play Policy compliance',
        hi: 'प्रत्येक ऐप के लिए पारदर्शी प्राइवेसी विवरण और Play अनुपालन',
      },
      {
        en: 'Long-term maintenance and Android OS compatibility updates',
        hi: 'दीर्घकालिक मेंटेनेंस और नए Android OS अपडेट सपोर्ट',
      },
    ],
    proofMetric: '0 Cloud',
    proofContext: {
      en: 'External server uploads required across core local utility workflows',
      hi: 'मुख्य लोकल यूटिलिटी ऐप्स के लिए किसी बाहरी क्लाउड अपलोड की आवश्यकता नहीं',
    },
  },
];

export const READY_TO_PUBLISH_PACKAGE = {
  price: '₹11,000/-',
  paymentModel: {
    en: '50% advance token to begin development, and remaining 50% after your app is approved and live on the store.',
    hi: 'प्रोजेक्ट शुरू होने पर 50% एडवांस (टोकन राशि) और शेष 50% भुगतान ऐप के सफलतापूर्वक लाइव होने के बाद।',
  },
  readyAppModules: [
    {
      num: '01',
      title: { en: 'About Your Business', hi: 'बिजनेस परिचय व प्रोफाइल' },
      detail: {
        en: 'Company story, mission, and verified brand identity.',
        hi: 'आपकी कंपनी का परिचय, इतिहास और प्रोफाइल।',
      },
    },
    {
      num: '02',
      title: { en: 'Services & Products', hi: 'उत्पाद और सेवाएं' },
      detail: {
        en: 'Structured showcase of your catalog and offerings.',
        hi: 'आपके उत्पादों और सेवाओं की विस्तृत व आकर्षक सूची।',
      },
    },
    {
      num: '03',
      title: { en: 'Business Gallery', hi: 'बिजनेस गैलरी (10 फ़ोटो)' },
      detail: {
        en: 'Up to 10 high-resolution office, store, or product photos.',
        hi: 'आपके ऑफिस, स्टोर या प्रोडक्ट्स की हाई-क्वालिटी तस्वीरें।',
      },
    },
    {
      num: '04',
      title: { en: 'Video Showcase', hi: 'वीडियो शोकेस (5 वीडियो)' },
      detail: {
        en: 'Up to 5 promotional, demo, or customer review videos.',
        hi: 'आपके बिजनेस, प्रमोशनल या कस्टमर रिव्यू वीडियो।',
      },
    },
    {
      num: '05',
      title: { en: 'Google Maps Location', hi: 'बिजनेस लोकेशन (Maps)' },
      detail: {
        en: 'One-tap Google Maps navigation straight to your shop.',
        hi: 'ग्राहकों को आपके स्टोर या ऑफिस तक पहुँचाने के लिए मैप नेविगेशन।',
      },
    },
    {
      num: '06',
      title: { en: 'UPI & Payment Options', hi: 'यूपीआई व पेमेंट विकल्प' },
      detail: {
        en: 'Integrated UPI and secure digital payment workflows.',
        hi: 'सुरक्षित पेमेंट गेटवे, यूपीआई (UPI) और आसान भुगतान विकल्प।',
      },
    },
    {
      num: '07',
      title: { en: 'Contact & Feedback', hi: 'संपर्क व फीडबैक फॉर्म' },
      detail: {
        en: 'Direct customer inquiry, WhatsApp & feedback capture.',
        hi: 'ग्राहकों से सीधे जुड़ने, पूछताछ और फीडबैक का डायनामिक फॉर्म।',
      },
    },
    {
      num: '08',
      title: { en: 'Instant FAQs', hi: 'त्वरित प्रश्नोत्तर (FAQs)' },
      detail: {
        en: 'Clear answers to your customers’ most frequent queries.',
        hi: 'आपके बिजनेस और सेवाओं से जुड़े मुख्य सवालों के त्वरित जवाब।',
      },
    },
  ],
  publishingHighlights: [
    {
      num: '01',
      title: { en: 'Zero Testing Setup Hassle', hi: 'शून्य टेस्टिंग झंझट' },
      detail: {
        en: 'No need to manage complex closed-tester groups or internal track configurations on your own.',
        hi: 'आपको क्लोज्ड टेस्टर्स या आंतरिक ट्रैक्स सेटअप करने की जटिल प्रक्रिया में उलझने की आवश्यकता नहीं।',
      },
    },
    {
      num: '02',
      title: { en: 'Fast Production Deployment', hi: 'त्वरित लाइव पब्लिशिंग' },
      detail: {
        en: 'Streamlined release pipeline with Target API 35, signed AAB build, store assets, and Data Safety compliance.',
        hi: 'Target API 35, साइन्ड AAB बिल्ड, स्टोर ग्राफ़िक्स और Data Safety अनुपालन के साथ तेज़ लाइव लॉन्च।',
      },
    },
    {
      num: '03',
      title: { en: 'Full Ownership Transfer', hi: 'पूर्ण स्वामित्व हस्तांतरण' },
      detail: {
        en: 'Once live on Google Play, complete app ownership is transferred smoothly to your personal developer account under Google policies.',
        hi: 'ऐप लाइव होने के बाद Google की आधिकारिक नीतियों के तहत पूरा मालिकाना हक आपके निजी अकाउंट पर ट्रांसफर किया जाता है।',
      },
    },
  ],
};

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: 'source-code',
    title: {
      en: 'Ready-to-Publish App',
      hi: 'रेडी-टू-पब्लिश ऐप',
    },
    cadence: {
      en: 'Starting ₹11,000/- · All-in-One Package',
      hi: '₹11,000/- से शुरू · ऑल-इन-वन पैकेज',
    },
    price: {
      en: '₹11,000/-',
      hi: '₹11,000/-',
    },
    priceNote: {
      en: 'Minimum starting price · 50% advance, 50% after live launch',
      hi: 'न्यूनतम शुरुआती कीमत · 50% एडवांस, 50% लाइव होने के बाद',
    },
    description: {
      en: 'Launch your ready-to-publish business app or turnkey source codebase with all 8 essential business sections, UPI payments, Maps, and clean branding.',
      hi: 'अपने बिजनेस के लिए 8 मुख्य सेक्शन्स, UPI पेमेंट, Google Maps और कस्टम ब्रांडिंग के साथ तैयार रेडी-टू-पब्लिश ऐप या सोर्स कोड तुरंत लॉन्च करें।',
    },
    includes: [
      {
        en: '8 ready business modules (Catalog, Gallery, Videos, Maps, UPI, FAQs)',
        hi: '8 तैयार बिजनेस मॉड्यूल (प्रोडक्ट्स, गैलरी, वीडियो, मैप, UPI, FAQs)',
      },
      {
        en: 'Complete branded build & Android Studio project handover',
        hi: 'कस्टम ब्रांडेड बिल्ड और संपूर्ण प्रोजेक्ट सेटअप',
      },
      {
        en: 'AdMob / Play Billing & WhatsApp inquiry hooks ready',
        hi: 'AdMob / Play Billing और WhatsApp पूछताछ पहले से तैयार',
      },
      {
        en: 'Transparent 50% advance + 50% post-live payment terms',
        hi: 'पारदर्शी भुगतान: 50% एडवांस व 50% लाइव होने के बाद',
      },
    ],
    ctaLabel: {
      en: 'Book Ready-to-Publish App',
      hi: 'रेडी-टू-पब्लिश ऐप बुक करें',
    },
  },
  {
    id: 'custom-build',
    title: {
      en: 'Custom App, Website & Games',
      hi: 'कस्टम ऐप, वेबसाइट व गेम्स',
    },
    cadence: {
      en: 'We Build For: Android · iOS · Unity',
      hi: 'प्लेटफ़ॉर्म: Android · iOS · Unity · Web',
    },
    price: {
      en: 'From ₹11,000/-',
      hi: '₹11,000/- से शुरू',
    },
    priceNote: {
      en: 'Minimum starting price for custom Apps, Websites & Games',
      hi: 'कस्टम ऐप, वेबसाइट और गेम्स की न्यूनतम शुरुआती कीमत',
    },
    description: {
      en: 'Commission a custom Android or iOS app, responsive business website, or 2D/3D/AR Unity game engineered from concept to full store launch.',
      hi: 'अपने आइडिया के अनुसार Android या iOS ऐप, प्रोफेशनल वेबसाइट या Unity 2D/3D/AR गेम शुरू से लॉन्च तक बनवाएं।',
    },
    includes: [
      {
        en: 'Cross-platform & native builds for Android, iOS, Unity & Web',
        hi: 'Android, iOS, Unity और वेबसाइट के लिए आधुनिक डेवलपमेंट',
      },
      {
        en: 'Custom UI/UX design, fast performance & QA testing',
        hi: 'कस्टम UI/UX डिज़ाइन, तेज़ परफॉर्मेंस व पूर्ण QA टेस्टिंग',
      },
      {
        en: 'Full source code ownership upon final milestone delivery',
        hi: 'अंतिम डिलीवरी पर संपूर्ण सोर्स कोड का मालिकाना हक',
      },
      {
        en: 'Google Play & App Store release prep with Data Safety docs',
        hi: 'Play Store / App Store रिलीज़ तैयारी व प्राइवेसी डॉक्यूमेंटेशन',
      },
    ],
    ctaLabel: {
      en: 'Start Custom Project',
      hi: 'कस्टम प्रोजेक्ट शुरू करें',
    },
    recommended: true,
  },
  {
    id: 'play-publishing',
    title: {
      en: 'App Publishing Service',
      hi: 'ऐप पब्लिशिंग सेवा',
    },
    cadence: {
      en: 'Direct Production · Policy & Ownership',
      hi: 'सीधी पब्लिशिंग · पॉलिसी व स्वामित्व',
    },
    price: {
      en: 'Fast Launch',
      hi: 'त्वरित लॉन्च',
    },
    priceNote: {
      en: 'Zero closed-testing hassle · Full account ownership transfer',
      hi: 'शून्य टेस्टिंग झंझट · पूर्ण अकाउंट ट्रांसफर सपोर्ट',
    },
    description: {
      en: 'Publish your app smoothly to production, upgrade legacy apps to Target API 35, resolve Play Console flags, and transfer full ownership to your account.',
      hi: 'बिना टेस्टिंग झंझट के अपना ऐप पब्लिश करवाएं, Target API 35 अपग्रेड करें और लाइव होने के बाद पूर्ण मालिकाना हक अपने अकाउंट पर पाएं।',
    },
    includes: [
      {
        en: 'Target API 35, signed AAB build & Play Console compliance check',
        hi: 'Target API 35, साइन्ड AAB बिल्ड और Play Console अनुपालन जांच',
      },
      {
        en: 'Zero closed-tester setup hassle & fast production deployment',
        hi: 'क्लोज्ड टेस्टिंग की उलझन से मुक्ति और तेज़ लाइव डिप्लॉयमेंट',
      },
      {
        en: 'Store listing copy, feature graphic & Privacy Policy setup',
        hi: 'स्टोर लिस्टिंग कॉपी, फीचर ग्राफिक और प्राइवेसी पॉलिसी सेटअप',
      },
      {
        en: 'Seamless official app ownership transfer to your Play account',
        hi: 'लाइव होने के बाद आपके निजी अकाउंट पर सुरक्षित ओनरशिप ट्रांसफर',
      },
    ],
    ctaLabel: {
      en: 'Book App Publishing Service',
      hi: 'ऐप पब्लिशिंग सेवा बुक करें',
    },
  },
];

export function pickText(text: BilingualText, lang: LanguageMode): string {
  return lang === 'hi' ? text.hi : text.en;
}
