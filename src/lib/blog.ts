// Lógica pura del blog (specs/004-blog-hub, research.md §1 a §3). Sin imports de Astro,
// para probarla con `node --test src/lib/`.

/** Slug de una etiqueta: sin acentos, en minúsculas y con guiones ("Flujo de trabajo" → "flujo-de-trabajo"). */
export function tagSlug(text: string): string {
	return text
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

/** Palabras por minuto para el tiempo de lectura (FR-002). */
export const WORDS_PER_MINUTE = 200;

/**
 * Minutos de lectura de un cuerpo MDX: palabras / 200, hacia arriba y como mínimo 1.
 * No cuenta las líneas `import`/`export` ni las etiquetas JSX; el código sí cuenta.
 */
export function readingTime(body: string): number {
	const text = body
		.replace(/^\s*(import|export)\s.*$/gm, " ")
		.replace(/<\/?[A-Za-z][^>]*>/g, " ");
	const words = text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
	return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/**
 * Una nota está publicada si no es borrador y su fecha ya llegó. `now` es el momento del build:
 * una nota con fecha futura aparece en el primer build posterior a su `pubDate`.
 */
export function isPublished(note: { draft: boolean; pubDate: Date }, now: Date): boolean {
	return !note.draft && note.pubDate.getTime() <= now.getTime();
}

/** Anterior (más vieja) y siguiente (más nueva) de una lista ordenada de la más reciente a la más vieja. */
export function neighbors<T>(list: readonly T[], index: number): { previous?: T; next?: T } {
	return { previous: list[index + 1], next: index > 0 ? list[index - 1] : undefined };
}

export interface RelatedCandidate {
	id: string;
	tags: readonly string[];
	date: Date;
}

/**
 * Hasta `limit` notas relacionadas: por número de etiquetas compartidas (por slug), luego por fecha;
 * si faltan, se completan con las más recientes. Nunca incluye la nota actual ni las de `exclude`.
 */
export function pickRelated<T extends RelatedCandidate>(
	current: RelatedCandidate,
	candidates: readonly T[],
	exclude: readonly string[] = [],
	limit = 3,
): T[] {
	const own = new Set(current.tags.map(tagSlug));
	const skip = new Set([current.id, ...exclude]);
	return candidates
		.filter((candidate) => !skip.has(candidate.id))
		.map((candidate) => ({
			candidate,
			shared: new Set(candidate.tags.map(tagSlug).filter((slug) => own.has(slug))).size,
		}))
		.sort((a, b) => b.shared - a.shared || b.candidate.date.getTime() - a.candidate.date.getTime())
		.slice(0, limit)
		.map(({ candidate }) => candidate);
}
