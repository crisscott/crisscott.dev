import { getCollection, type CollectionEntry } from "astro:content";
import { localizePath, type Lang } from "@/i18n/utils";

export type NoteEntry = CollectionEntry<"notes">;

/** Slug público de la nota: el nombre del archivo sin la carpeta del idioma. */
export function noteSlug(entry: NoteEntry): string {
	return entry.id.split("/").pop() ?? entry.id;
}

/** Ruta de la nota en su idioma: `/notas/<slug>/` o `/en/notes/<slug>/`. */
export function notePath(entry: NoteEntry): string {
	return localizePath(`/notas/${noteSlug(entry)}/`, entry.data.lang);
}

/**
 * Criterio único de visibilidad: los borradores solo existen en `pnpm dev`. En el build
 * `import.meta.env.DEV` es `false`, así que no llegan a páginas, índices, RSS ni sitemap.
 */
export function isVisible(entry: NoteEntry): boolean {
	return !entry.data.draft || import.meta.env.DEV;
}

/** Notas visibles de un idioma (en dev incluye borradores), de la más reciente a la más antigua. */
export async function getNotes(lang: Lang): Promise<NoteEntry[]> {
	const entries = await getCollection("notes", (entry) => entry.data.lang === lang && isVisible(entry));
	return entries.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** La misma nota en otro idioma, si existe y es visible. */
export async function getNoteTranslation(entry: NoteEntry, lang: Lang): Promise<NoteEntry | undefined> {
	const key = entry.data.translationKey;
	if (!key) return undefined;
	const [match] = await getCollection(
		"notes",
		(other) => other.data.lang === lang && isVisible(other) && other.data.translationKey === key,
	);
	return match;
}

/** Fecha legible en el idioma de la página. */
export function formatDate(date: Date, lang: Lang): string {
	return new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", {
		dateStyle: "long",
		timeZone: "UTC",
	}).format(date);
}
