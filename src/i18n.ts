import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';

import ru from "../src/locales/ru.json"
import kk from "../src/locales/kk.json"

i18n
.use(initReactI18next)
.use(Backend)
.use(LanguageDetector)
.init({
  lng:"ru",
  debug:true,
  fallbackLng:"ru",
  resources:{
    ru: { translation: ru },
    kk: {translations: kk},
  },
})