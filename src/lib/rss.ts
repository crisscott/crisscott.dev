import rss from "@astrojs/rss";
import { t, type Lang } from "@/i18n/utils";
import { getNotes, notePath } from "@/lib/notes";

/** RSS de las notas publicadas de un idioma (`/rss.xml`, `/en/rss.xml`). */
export async function notesFeed(lang: Lang, site: URL | undefined): Promise<Response> {
	if (!site) throw new Error("Falta `site` en astro.config.mjs: el RSS necesita URLs absolutas.");
	const notes = await getNotes(lang);
	return rss({
		title: t(lang, "notes.rssTitle"),
		description: t(lang, "notes.description"),
		site,
		items: notes.map((note) => ({
			title: note.data.title,
			description: note.data.description,
			pubDate: note.data.pubDate,
			link: notePath(note),
			categories: note.data.tags,
		})),
		customData: `<language>${lang === "es" ? "es-MX" : "en-US"}</language>`,
	});
}

/** El RSS solo existe si hay notas publicadas en el idioma. */
export async function feedPaths(lang: Lang) {
	return (await getNotes(lang)).length > 0 ? [{ params: { feed: "rss" } }] : [];
}
