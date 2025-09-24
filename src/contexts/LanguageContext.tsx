import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'mr' | 'te' | 'ur';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Mock translations for multilingual support
const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.report': 'Report Hazard',
    'nav.map': 'Live Map',
    'nav.community': 'Community',
    'nav.analytics': 'Analytics',
    'nav.emergency': 'Emergency',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.logout': 'Logout',
    'nav.profile': 'Profile',
    'nav.settings': 'Settings',
    'home.title': 'OceanGuard',
    'home.subtitle': 'Protecting Our Oceans Together',
    'home.description': 'A comprehensive platform for crowdsourced ocean hazard reporting and real-time monitoring.',
    'login.title': 'Sign In to OceanGuard',
    'login.subtitle': 'Access your ocean safety dashboard',
    'login.email': 'Email Address',
    'login.password': 'Password',
    'login.signin': 'Sign In',
    'login.google': 'Continue with Google',
    'login.demo': 'Demo Credentials',
    'chatbot.title': 'Ocean Assistant',
    'chatbot.placeholder': 'Ask me about ocean safety...',
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System'
  },
  hi: {
    'nav.dashboard': 'डैशबोर्ड',
    'nav.report': 'खतरे की रिपोर्ट',
    'nav.map': 'लाइव मैप',
    'nav.community': 'समुदाय',
    'nav.analytics': 'विश्लेषण',
    'nav.emergency': 'आपातकाल',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइनअप',
    'nav.logout': 'लॉगआउट',
    'nav.profile': 'प्रोफ़ाइल',
    'nav.settings': 'सेटिंग्स',
    'home.title': 'ओशनगार्ड',
    'home.subtitle': 'एक साथ समुद्रों की रक्षा',
    'home.description': 'समुद्री खतरों की रिपोर्ट और वास्तविक समय निगरानी के लिए एक व्यापक मंच।',
    'login.title': 'ओशनगार्ड में साइन इन करें',
    'login.subtitle': 'अपने समुद्री सुरक्षा डैशबोर्ड तक पहुंचें',
    'login.email': 'ईमेल पता',
    'login.password': 'पासवर्ड',
    'login.signin': 'साइन इन',
    'login.google': 'Google के साथ जारी रखें',
    'login.demo': 'डेमो क्रेडेंशियल',
    'chatbot.title': 'समुद्री सहायक',
    'chatbot.placeholder': 'समुद्री सुरक्षा के बारे में पूछें...',
    'theme.light': 'हल्का',
    'theme.dark': 'गहरा',
    'theme.system': 'सिस्टम'
  },
  mr: {
    'nav.dashboard': 'डॅशबोर्ड',
    'nav.report': 'धोक्याची तक्रार',
    'nav.map': 'लाइव्ह मॅप',
    'nav.community': 'समुदाय',
    'nav.analytics': 'विश्लेषण',
    'nav.emergency': 'आणीबाणी',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइनअप',
    'nav.logout': 'लॉगआऊट',
    'nav.profile': 'प्रोफाइल',
    'nav.settings': 'सेटिंग्ज',
    'home.title': 'ओशनगार्ड',
    'home.subtitle': 'एकत्रितपणे आमच्या समुद्रांचे संरक्षण',
    'home.description': 'समुद्री धोक्यांच्या अहवालासाठी आणि रीअल-टाइम मॉनिटरिंगसाठी एक व्यापक प्लॅटफॉर्म.',
    'login.title': 'ओशनगार्डमध्ये साइन इन करा',
    'login.subtitle': 'तुमच्या समुद्री सुरक्षा डॅशबोर्डमध्ये प्रवेश करा',
    'login.email': 'ईमेल पत्ता',
    'login.password': 'पासवर्ड',
    'login.signin': 'साइन इन',
    'login.google': 'Google सह सुरू ठेवा',
    'login.demo': 'डेमो क्रेडेंशियल',
    'chatbot.title': 'समुद्री सहाय्यक',
    'chatbot.placeholder': 'समुद्री सुरक्षेबद्दल विचारा...',
    'theme.light': 'हलका',
    'theme.dark': 'गडद',
    'theme.system': 'सिस्टम'
  },
  te: {
    'nav.dashboard': 'డాష్‌బోర్డ్',
    'nav.report': 'ప్రమాద నివేదిక',
    'nav.map': 'లైవ్ మ్యాప్',
    'nav.community': 'కమ్యూనిటీ',
    'nav.analytics': 'విశ్లేషణలు',
    'nav.emergency': 'అత్యవసరం',
    'nav.login': 'లాగిన్',
    'nav.signup': 'సైన్ అప్',
    'nav.logout': 'లాగ్అవుట్',
    'nav.profile': 'ప్రొఫైల్',
    'nav.settings': 'సెట్టింగులు',
    'home.title': 'ఓషన్‌గార్డ్',
    'home.subtitle': 'మా సముద్రాలను కలిసి రక్షిస్తూ',
    'home.description': 'సముద్ర ప్రమాదాల నివేదిక మరియు రియల్-టైమ్ పర్యవేక్షణ కోసం ఒక సమగ్ర వేదిక.',
    'login.title': 'ఓషన్‌గార్డ్‌లో సైన్ ఇన్ చేయండి',
    'login.subtitle': 'మీ సముద్ర భద్రతా డాష్‌బోర్డ్‌ను యాక్సెస్ చేయండి',
    'login.email': 'ఇమెయిల్ చిరునామా',
    'login.password': 'పాస్‌వర్డ్',
    'login.signin': 'సైన్ ఇన్',
    'login.google': 'Google తో కొనసాగించండి',
    'login.demo': 'డెమో క్రెడెన్షియల్స్',
    'chatbot.title': 'సముద్ర సహాయకుడు',
    'chatbot.placeholder': 'సముద్ర భద్రత గురించి అడగండి...',
    'theme.light': 'తేలిక',
    'theme.dark': 'ముదురు',
    'theme.system': 'సిస్టమ్'
  },
  ur: {
    'nav.dashboard': 'ڈیش بورڈ',
    'nav.report': 'خطرے کی رپورٹ',
    'nav.map': 'لائیو میپ',
    'nav.community': 'کمیونٹی',
    'nav.analytics': 'تجزیات',
    'nav.emergency': 'ہنگامی',
    'nav.login': 'لاگ ان',
    'nav.signup': 'سائن اپ',
    'nav.logout': 'لاگ آؤٹ',
    'nav.profile': 'پروفائل',
    'nav.settings': 'سیٹنگز',
    'home.title': 'اوشن گارڈ',
    'home.subtitle': 'ہمارے سمندروں کو مل کر محفوظ رکھنا',
    'home.description': 'سمندری خطرات کی رپورٹنگ اور حقیقی وقت کی نگرانی کے لیے ایک جامع پلیٹ فارم۔',
    'login.title': 'اوشن گارڈ میں سائن ان کریں',
    'login.subtitle': 'اپنے سمندری حفاظت ڈیش بورڈ تک رسائی حاصل کریں',
    'login.email': 'ای میل ایڈریس',
    'login.password': 'پاس ورڈ',
    'login.signin': 'سائن ان',
    'login.google': 'Google کے ساتھ جاری رکھیں',
    'login.demo': 'ڈیمو کریڈنشلز',
    'chatbot.title': 'سمندری معاون',
    'chatbot.placeholder': 'سمندری حفاظت کے بارے میں پوچھیں...',
    'theme.light': 'ہلکا',
    'theme.dark': 'گہرا',
    'theme.system': 'سسٹم'
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && translations[savedLanguage]) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};