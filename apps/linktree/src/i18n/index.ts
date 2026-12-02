import { createI18n } from "vue-i18n";

import en from "./en.json";
import it from "./it.json";

export type Locale = "en" | "it";

export const locales: Record<Locale, string> = {
  en: "English",
  it: "Italiano",
};

const isLocale = (value: string | null): value is Locale =>
  value !== null && Object.hasOwn(locales, value);

const stored = localStorage.getItem("locale");

const i18n = createI18n<[typeof en], Locale, false>({
  legacy: false,
  locale: isLocale(stored) ? stored : "en",
  fallbackLocale: "en",
  messages: { en, it },
});

export function setLocale(locale: Locale): void {
  i18n.global.locale.value = locale;
  localStorage.setItem("locale", locale);
  document.documentElement.lang = locale;
}

setLocale(i18n.global.locale.value);

export default i18n;
