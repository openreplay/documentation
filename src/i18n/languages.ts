/**
 * Map of language codes to a written out language name.
 * Used to populate the language switcher in the navbar.
 */
export default {
	en: 'English',
	// de: 'Deutsch',
	// es: 'Español',
	// 'zh-cn': '简体中文',
	// 'zh-tw': '正體中文',
	// fr: 'Français',
	// ar: 'العربية',
	// ru: 'Русский',
	es: 'Espa\xF1ol',
	fr: 'Fran\xE7ais',
	ru: '\u0420\u0443\u0441\u0441\u043A\u0438\u0439',
	zh: '\u4e2d\u6587',
	'ar-ae': '\u0627\u0644\u0639\u0631\u0628\u064A\u0629',
	ja: '\u65E5\u672C\u8A9E',
	pt: 'Portugu\xEAs',
	de: 'Deutsch',
	ko: '\uD55C\uAD6D\uC5B4',
	it: 'Italiano'
};
export const rtlLanguages = new Set(['ar', 'ar-ae']);

/**
 * Languages translated for the latest docs version only (no `vX.Y.Z/` folders).
 * Versioned URLs in these languages fall back to English: the version and
 * language pickers route there directly, and hreflang alternates skip them.
 */
export const latestOnlyLanguages = new Set(['ja', 'pt', 'de', 'ko', 'it']);

/**
 * Versions kept in English only: no language has a `vX.Y.Z/` folder for them
 * except `en`. Their translations were ~58% of all pages compiled per deploy
 * while drawing almost no traffic, so `/<lang>/vX.Y.Z/…` now resolves through
 * the redirect stubs of `src/pages/[lang]/[...fallback].astro`.
 * Entries match `VERSIONS[].title` in `src/config.ts` (no leading `v`).
 * When a version stops being translated, delete its folders in every non-English
 * language and add it here.
 */
export const englishOnlyVersions = new Set([
	'1.26.0',
	'1.25.0',
	'1.24.0',
	'1.23.0',
	'1.22.0',
	'1.21.0',
	'1.20.0',
]);

/**
 * Whether `lang` has its own pages for `version`.
 * `version` is a bare number such as `1.26.0`; empty means the latest docs.
 */
export function hasTranslatedVersion(lang: string, version?: string | null): boolean {
	if (lang === 'en' || !version) return true;
	return !latestOnlyLanguages.has(lang) && !englishOnlyVersions.has(version);
}
