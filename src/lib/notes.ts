import { getCollection, type CollectionEntry } from "astro:content";
import { localizePath, type Lang } from "@/i18n/utils";
import { isPublished, neighbors, pickRelated, readingTime, tagSlug } from "@/lib/blog";

export type NoteEntry = CollectionEntry<"notes">;

/** Slug público de la nota: el nombre del archivo sin la carpeta del idioma. */
export function noteSlug(entry: NoteEntry): string {
	return entry.id.split("/").pop() ?? entry.id;
}

/** Ruta de la nota en su idioma: `/notas/<slug>/` o `/en/notes/<slug>/`. */
export function notePath(entry: NoteEntry): string {
	return localizePath(`/notas/${noteSlug(entry)}/`, entry.data.lang);
}

/** Momento del build, el mismo para todas las páginas. */
const buildTime = new Date();

/**
 * Criterio único de visibilidad: los borradores y las notas programadas (con `pubDate` futura) solo
 * existen en `pnpm dev`. En el build `import.meta.env.DEV` es `false`, así que no llegan a páginas,
 * índices, RSS ni sitemap. El build diario de `main.yml` publica las programadas cuando llega su fecha.
 */
export function isVisible(entry: NoteEntry): boolean {
	return isPublished(entry.data, buildTime) || import.meta.env.DEV;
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

/** Minutos de lectura de una nota, calculados en el build (FR-002). */
export function readingMinutes(entry: NoteEntry): number {
	return readingTime(entry.body ?? "");
}

/** Ruta de una etiqueta: `/notas/etiquetas/<slug>/` o `/en/notes/tags/<slug>/` (contracts/routes.md). */
export function tagPath(slug: string, lang: Lang): string {
	return lang === "es" ? `/notas/etiquetas/${slug}/` : `/en/notes/tags/${slug}/`;
}

export interface NoteTag {
	slug: string;
	/** Texto visible; si varios textos comparten slug, el primero en orden alfabético. */
	name: string;
	notes: NoteEntry[];
	count: number;
}

/** Etiquetas usadas en las notas visibles de un idioma, de la más usada a la menos (data-model.md › Etiqueta). */
export async function getTags(lang: Lang): Promise<NoteTag[]> {
	const bySlug = new Map<string, { names: Set<string>; notes: NoteEntry[] }>();
	for (const note of await getNotes(lang)) {
		for (const name of note.data.tags) {
			const slug = tagSlug(name);
			if (!slug) continue;
			const tag = bySlug.get(slug) ?? { names: new Set<string>(), notes: [] };
			tag.names.add(name);
			if (!tag.notes.includes(note)) tag.notes.push(note);
			bySlug.set(slug, tag);
		}
	}
	return [...bySlug]
		.map(([slug, { names, notes }]) => ({
			slug,
			name: [...names].sort((a, b) => a.localeCompare(b))[0] ?? slug,
			notes,
			count: notes.length,
		}))
		.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Anterior, siguiente y hasta 3 relacionadas de una nota, en su idioma (research.md §3). */
export async function relatedNotes(
	entry: NoteEntry,
): Promise<{ related: NoteEntry[]; previous?: NoteEntry; next?: NoteEntry }> {
	const notes = await getNotes(entry.data.lang);
	const { previous, next } = neighbors(notes, notes.findIndex((note) => note.id === entry.id));
	const toCandidate = (note: NoteEntry) => ({ id: note.id, tags: note.data.tags, date: note.data.pubDate, note });
	const exclude = [previous?.id, next?.id].filter((id): id is string => Boolean(id));
	const related = pickRelated(toCandidate(entry), notes.map(toCandidate), exclude).map(({ note }) => note);
	return { related, previous, next };
}
