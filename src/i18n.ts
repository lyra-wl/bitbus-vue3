import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import zhCN from "./locales/zh-CN.json";

export type MessageSchema = typeof en;

export const STORAGE_LOCALE_KEY = "bitbus-locale";

export type AppLocale = "en" | "zh-CN";

export function getSavedLocale(): AppLocale {
	if (typeof localStorage === "undefined") return "en";
	const v = localStorage.getItem(STORAGE_LOCALE_KEY);
	if (v === "zh-CN" || v === "en") return v;
	return "en";
}

export function persistLocale(locale: AppLocale) {
	localStorage.setItem(STORAGE_LOCALE_KEY, locale);
}

export const i18n = createI18n({
	legacy: false,
	locale: getSavedLocale(),
	fallbackLocale: "en",
	messages: {
		en,
		"zh-CN": zhCN,
	},
});
