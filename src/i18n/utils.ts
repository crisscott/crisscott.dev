import { en } from "./en";
import { es, type UiKey } from "./es";

export const languages = { es: "Español", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "es";

const dictionaries: Record<Lang, Record<UiKey, string>> = { es, en };

export type { UiKey };

export function isLang(value: unknown): value is Lang {
	return typeof value === "string" && value in languages;
}

/** Idioma de una URL: `/en/...` es inglés; todo lo demás, español. */
export function getLang(url: URL): Lang {
	const [, first] = url.pathname.split("/");
	return isLang(first) ? first : defaultLang;
}

/** Texto de interfaz en el idioma pedido. */
export function t(lang: Lang, key: UiKey): string {
	return dictionaries[lang][key];
}

/**
 * Ruta en el idioma pedido. Recibe la ruta sin prefijo de idioma (`/`, `/casos/`)
 * y agrega `/en` cuando hace falta. No traduce segmentos: eso llega con las páginas que los usan.
 */
export function localizePath(path: string, lang: Lang): string {
	const clean = path.startsWith("/") ? path : `/${path}`;
	return lang === defaultLang ? clean : `/${lang}${clean}`;
}
