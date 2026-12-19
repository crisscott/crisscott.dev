import rss from "@astrojs/rss";
import { t, type Lang } from "@/i18n/utils";
import { getNotes, notePath } from "@/lib/notes";

/** RSS de las notas publicadas de un idioma (`/rss.xml`, `/en/rss.xml`). */
export async function notesFeed(lang: Lang, site: URL | undefined): Promise<Response> {
	if (!site) throw new Error("Falta `site` en astro.config.mjs: el RSS necesita URLs absolutas.");
	const notes = await getNotes(lang);
	// Enlace a sí mismo que pide el validador de feeds del W3C (`atom:link rel="self"`).
	const self = new URL(lang === "es" ? "/rss.xml" : "/en/rss.xml", site).href;
	return rss({
		title: t(lang, "notes.rssTitle"),
		description: t(lang, "notes.description"),
		site,
		xmlns: { atom: "http://www.w3.org/2005/Atom" },
		items: notes.map((note) => ({
			title: note.data.title,
			description: note.data.description,
			pubDate: note.data.pubDate,
			link: notePath(note),
			categories: note.data.tags,
		})),
		customData: `<language>${lang === "es" ? "es-MX" : "en-US"}</language><atom:link href="${self}" rel="self" type="application/rss+xml"/>`,
	});
}

/** El RSS solo existe si hay notas publicadas en el idioma. */
export async function feedPaths(lang: Lang) {
	return (await getNotes(lang)).length > 0 ? [{ params: { feed: "rss" } }] : [];
}
