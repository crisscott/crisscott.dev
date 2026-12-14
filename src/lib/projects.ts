import { getCollection, type CollectionEntry } from "astro:content";
import { localizePath, type Lang } from "@/i18n/utils";

export type ProjectEntry = CollectionEntry<"projects">;

/** Slug público del proyecto: el nombre del archivo sin la carpeta del idioma (`es/cfdi-assistant` → `cfdi-assistant`). */
export function projectSlug(entry: ProjectEntry): string {
	return entry.id.split("/").pop() ?? entry.id;
}

/** Ruta del proyecto en su idioma: `/proyectos/<slug>/` o `/en/projects/<slug>/`. */
export function projectPath(entry: ProjectEntry): string {
	return localizePath(`/proyectos/${projectSlug(entry)}/`, entry.data.lang);
}

/** Proyectos de un idioma, en el orden del índice (`order`, luego título). */
export async function getProjects(lang: Lang): Promise<ProjectEntry[]> {
	const entries = await getCollection("projects", (entry) => entry.data.lang === lang);
	return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** El mismo proyecto en otro idioma, si existe (se empareja por `translationKey`). */
export async function getProjectTranslation(entry: ProjectEntry, lang: Lang): Promise<ProjectEntry | undefined> {
	const [match] = await getCollection(
		"projects",
		(other) => other.data.lang === lang && other.data.translationKey === entry.data.translationKey,
	);
	return match;
}
