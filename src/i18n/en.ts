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

	"hero.greeting": "Hi, I’m Cristopher Scott.",
	"hero.titleBefore": "I build enterprise software with ",
	"hero.titleEmphasis": "AI",
	"hero.titleAfter": " as my main tool, and bring AI into your systems.",
	"hero.subtitle":
		"7+ years building and integrating enterprise systems: points of sale, ERPs, electronic invoicing and delivery platforms. Today I work with AI agents across the whole development cycle.",
	"hero.ctaContact": "Let’s talk about a project",
	"hero.contactSubject": "Project from crisscott.dev",
	"constellation.label": "An AI agent at the center, connected to a point of sale, delivery platforms, an ERP and CFDI invoicing.",
	"constellation.agent": "Agent",

	"whatIDo.heading": "What I do",
	"whatIDo.fullstack.title": "AI-accelerated full-stack development",
	"whatIDo.fullstack.body":
		"Complete web apps and backends, with AI agents in the design, the code, the tests and the review. Faster, without losing control of what ships.",
	"whatIDo.ai.title": "AI integration into your systems",
	"whatIDo.ai.body":
		"LLMs, agents and MCP servers connected to your data and processes, with deterministic checks where mistakes are costly.",
	"whatIDo.systems.title": "Enterprise systems integration",
	"whatIDo.systems.body":
		"Points of sale, ERPs, electronic invoicing (CFDI) and delivery platforms talking to each other, in real time.",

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


	"cases.title": "Case studies · Cristopher Scott",
	"cases.description":
		"Real projects by Cristopher Scott: the problem, the solution, the result and the role AI played in each one.",
	"cases.heading": "Case studies",
	"cases.intro": "Real projects told end to end: the problem, the solution, the result and the role AI played.",
	"cases.read": "Read the case study",
	"cases.otherVersion": "Leer en español",

	"notes.title": "Notes · Cristopher Scott",
	"notes.description": "Notes by Cristopher Scott on building software with AI, agents and systems integration.",
	"notes.heading": "Notes",
	"notes.intro": "What I learn building software with AI: workflows, agents, integrations and mistakes worth sharing.",
	"notes.rss": "Subscribe via RSS",
	"notes.rssTitle": "Notes by Cristopher Scott",
	"note.published": "Published on",
	"note.updated": "Updated on",
	"note.tags": "Topics",
	"note.titleSuffix": "Notes · Cristopher Scott",
	"note.otherVersion": "Leer en español",

	"case.projectFor": "Project for",
	"case.ownProject": "Personal project",
	"case.role": "Role",
	"case.period": "Period",
	"case.results": "Results",
	"case.stack": "Stack",
	"case.links": "Links",
	"case.aiRole": "Role of AI",
	"case.aiRole.tool": "AI as a development tool",
	"case.aiRole.feature": "AI as a product feature",
	"case.aiRole.none": "No AI",
	"case.titleSuffix": "Case study · Cristopher Scott",

	// El CV solo existe en español (spec §4.1).
	"cv.download": "Download CV (Spanish)",
};
