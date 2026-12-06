import type { UiKey } from "./es";

// English dictionary. Typed against the Spanish keys: a missing or extra key fails `pnpm check`.
export const en: Record<UiKey, string> = {
	"site.name": "Cristopher Scott",
	"site.role": "Full-stack developer",

	"lang.name": "English",
	"lang.switch": "Change language",

	"home.title": "Cristopher Scott · Full-stack developer",
	"home.description":
		"Portfolio of Cristopher Scott, a full-stack developer who uses AI as the main development tool and integrates AI into enterprise systems.",

	"wip.body": "This site is being rebuilt. For now, the full content is in Spanish.",
	"wip.otherVersion": "See the Spanish version",

	// El CV solo existe en español (spec §4.1).
	"cv.download": "Download CV (Spanish)",
};
