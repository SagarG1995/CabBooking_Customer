import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import RNLanguageDetector from '@os-team/i18next-react-native-language-detector';
// import { Localization } from 'expo-localization';
import en from "./locales/en/translation.json"
import hi from './locales/hi/translation.json';


const resources = {
  en: { translation: en },
  hi: { translation: hi },
};

i18n.use(RNLanguageDetector).use(initReactI18next).init({
  compatibilityJSON:"v3",
  fallbackLng: 'en',
  resources,
  detection: {
    order: ['react-native'],
    caches: ['react-native'],
  },
});

export default i18n;

