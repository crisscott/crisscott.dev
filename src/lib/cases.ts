import { getCollection, type CollectionEntry } from "astro:content";
import { localizePath, type Lang } from "@/i18n/utils";

export type CaseEntry = CollectionEntry<"cases">;

/** Slug público del caso: el nombre del archivo sin la carpeta del idioma (`es/delivery-pos` → `delivery-pos`). */
export function caseSlug(entry: CaseEntry): string {
	return entry.id.split("/").pop() ?? entry.id;
}

/** Ruta del caso en su idioma: `/casos/<slug>/` o `/en/case-studies/<slug>/`. */
export function casePath(entry: CaseEntry): string {
	return localizePath(`/casos/${caseSlug(entry)}/`, entry.data.lang);
}

/** Casos de un idioma, en el orden del índice. */
export async function getCases(lang: Lang): Promise<CaseEntry[]> {
	const entries = await getCollection("cases", (entry) => entry.data.lang === lang);
	return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** El mismo caso en otro idioma, si existe (se empareja por `translationKey`). */
export async function getTranslation(entry: CaseEntry, lang: Lang): Promise<CaseEntry | undefined> {
	const [match] = await getCollection(
		"cases",
		(other) => other.data.lang === lang && other.data.translationKey === entry.data.translationKey,
	);
	return match;
}

/** Casos destacados de un idioma (`featured: true`), en el orden del índice. Máximo 3 (spec §4.2.4). */
export async function getFeaturedCases(lang: Lang): Promise<CaseEntry[]> {
	return (await getCases(lang)).filter((entry) => entry.data.featured).slice(0, 3);
}
