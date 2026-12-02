import { createI18n } from "vue-i18n";

import en from "./en.json";
import it from "./it.json";

export type Locale = "en-GB" | "it-IT";

export const locales: Record<Locale, string> = {
  "en-GB": "English (UK)",
  "it-IT": "Italiano",
};

const toLocale = (tag: string | null) =>
  (Object.keys(locales) as Locale[]).find(
    (locale) => tag?.split("-")[0]?.toLowerCase() === locale.split("-")[0]
  );

const initialLocale =
  toLocale(localStorage.getItem("locale")) ??
  navigator.languages.map(toLocale).find(Boolean) ??
  "en-GB";

const i18n = createI18n<[typeof en], Locale, false>({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: "en-GB",
  messages: { "en-GB": en, "it-IT": it },
});

export function setLocale(locale: Locale): void {
  i18n.global.locale.value = locale;
  localStorage.setItem("locale", locale);
  document.documentElement.lang = locale;
}

setLocale(initialLocale);

export default i18n;
