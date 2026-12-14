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
 * Secciones cuyo nombre de ruta cambia entre idiomas (spec §3): `/proyectos/` ↔ `/en/projects/`.
 * Solo se traduce el primer segmento; los slugs se conservan.
 */
const translatedSections: Record<string, Partial<Record<Lang, string>>> = {
	casos: { en: "case-studies" },
	proyectos: { en: "projects" },
	notas: { en: "notes" },
};

function splitPath(path: string): { segments: string[]; rest: string } {
	const match = path.match(/^([^?#]*)(.*)$/);
	const pathname = match?.[1] ?? path;
	return { segments: pathname.split("/").filter(Boolean), rest: match?.[2] ?? "" };
}

/**
 * Ruta en el idioma pedido. Recibe la ruta en español sin prefijo (`/`, `/casos/x/`, `/#contact`),
 * agrega `/en` y traduce el nombre de la sección cuando hace falta.
 */
export function localizePath(path: string, lang: Lang): string {
	const clean = path.startsWith("/") ? path : `/${path}`;
	if (lang === defaultLang) return clean;

	const { segments, rest } = splitPath(clean);
	const [section, ...tail] = segments;
	const translated = section ? [translatedSections[section]?.[lang] ?? section, ...tail] : [];
	const pathname = clean.split(/[?#]/)[0] ?? "/";
	const trailing = translated.length === 0 || pathname.endsWith("/") ? "/" : "";
	return `/${[lang, ...translated].join("/")}${trailing}${rest}`;
}

/**
 * Ruta equivalente de la página actual en otro idioma (`/casos/x/` ↔ `/en/case-studies/x/`).
 * Si el slug de una página cambia entre idiomas, la página debe calcular su ruta alterna por su cuenta.
 */
export function translatePath(url: URL, to: Lang): string {
	const from = getLang(url);
	const { segments } = splitPath(url.pathname);
	if (from !== defaultLang) segments.shift();

	const [section, ...tail] = segments;
	const spanishSection =
		from === defaultLang || !section
			? section
			: (Object.keys(translatedSections).find((es) => translatedSections[es]?.[from] === section) ?? section);

	const trailing = segments.length === 0 || url.pathname.endsWith("/") ? "/" : "";
	const spanishPath = spanishSection ? `/${[spanishSection, ...tail].join("/")}${trailing}` : "/";
	return localizePath(spanishPath, to);
}
