import type { UiKey } from "./es";

// English dictionary. Typed against the Spanish keys: a missing or extra key fails `pnpm check`.
export const en: Record<UiKey, string> = {
	"site.name": "Cristopher Scott",
	"site.role": "Full-stack developer",

	"lang.name": "English",

	"site.tagline": "I build enterprise software with AI as my main tool, and bring AI into your systems.",
	"og.alt": "Cristopher Scott: I build enterprise software with AI as my main tool, and bring AI into your systems.",

	"notFound.title": "Page not found · Cristopher Scott",
	"notFound.heading": "This page doesn’t exist",
	"notFound.body": "The link may be broken, or the page may have moved.",
	"notFound.home": "Go to the home page",

	"a11y.skipToContent": "Skip to content",

	"nav.label": "Main",
	"nav.home": "Home",
	"nav.howIWork": "How I work",
	"nav.cases": "Case studies",
	"nav.notes": "Notes",
	"nav.contact": "Contact",
	"nav.openMenu": "Open menu",
	"nav.closeMenu": "Close menu",

	"theme.dark": "Dark theme",

	"lang.switchTo": "Ver en español",

	"footer.rights": "Cristopher Scott",
	"footer.source": "Site source on GitHub",
	"footer.social": "Social and contact",

	"home.title": "Cristopher Scott · Full-stack developer",
	"home.description":
		"Portfolio of Cristopher Scott, a full-stack developer who uses AI as the main development tool and integrates AI into enterprise systems.",

	"wip.body": "This site is being rebuilt. For now, the full content is in Spanish.",
	"wip.otherVersion": "See the Spanish version",

	// El CV solo existe en español (spec §4.1).
	"cv.download": "Download CV (Spanish)",
};
