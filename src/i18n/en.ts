import type { UiKey } from "./es";

// English dictionary. Typed against the Spanish keys: a missing or extra key fails `pnpm check`.
export const en: Record<UiKey, string> = {
	"site.name": "Cristopher Scott",

	"og.notesAlt": "Technical notes by Cristopher Scott on AI, enterprise software and development.",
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
	"hero.status": "Available for projects",
	"hero.domains": "POS · ERP · CFDI · Delivery · AI agents",

	"stack.backend": "Backend",
	"stack.frontend": "Frontend",
	"stack.data": "Databases",
	"stack.ops": "Infrastructure and tooling",

	"experience.heading": "Experience",
	"experience.education": "Education",

	"contact.heading": "Let’s talk",
	"contact.intro":
		"Have a project, a pending integration or an open role? Write to me and I’ll get back to you as soon as I can.",
	"contact.links": "Other ways to reach me",

	"a11y.skipToContent": "Skip to content",

	"notes.draft": "Draft",
	"nav.label": "Main",
	"nav.projects": "Projects",
	"nav.notes": "Notes",
	"nav.contact": "Contact",
	"nav.openMenu": "Open menu",
	"nav.closeMenu": "Close menu",

	"theme.dark": "Dark theme",

	"lang.switchTo": "Ver en español",

	"footer.rights": "Cristopher Scott",
	"footer.source": "Site source on GitHub",
	"footer.social": "Social and contact",
	"footer.version": "Version",
	"footer.changelog": "changelog on GitHub",

	"home.title": "Cristopher Scott · Full-stack developer",
	"home.description":
		"Portfolio of Cristopher Scott, a full-stack developer who uses AI as the main development tool and integrates AI into enterprise systems.",

	"notes.title": "Notes · Cristopher Scott",
	"notes.description": "Notes by Cristopher Scott on building software with AI, agents and systems integration.",
	"notes.heading": "Notes",
	"notes.intro": "What I learn building software with AI: workflows, agents, integrations and mistakes worth sharing.",
	"notes.rss": "Subscribe via RSS",
	"notes.rssTitle": "Notes by Cristopher Scott",
	"notes.eyebrow": "Technical notes",
	"notes.allTags": "Tags",
	"note.published": "Published on",
	"note.minRead": "min read",
	"note.back": "Notes",
	"note.related": "Related notes",
	"note.pagination": "More notes",
	"note.previous": "Previous",
	"note.next": "Next",
	"tag.eyebrow": "Tag",
	"tag.back": "All notes",
	"tag.noteOne": "note",
	"tag.noteMany": "notes",
	"tag.others": "Other tags",
	"tag.description": "Notes by Cristopher Scott about",
	"note.updated": "Updated on",
	"note.tags": "Topics",
	"note.titleSuffix": "Notes · Cristopher Scott",

	"projects.title": "Projects · Cristopher Scott",
	"projects.description":
		"Public projects by Cristopher Scott: tools with their repository, how to try them and the role AI plays in each one.",
	"projects.heading": "Projects",
	"projects.intro": "Public tools you can install and use. Each one has its repository, its license and a guide to try it.",
	"projects.homeIntro": "Public tools you can install and use, with their source code open.",
	"projects.all": "View all projects",
	"projects.view": "View the project",
	"projects.repo": "Repository",
	"projects.otherVersion": "Leer en español",

	"project.label": "Project",
	"project.status": "Status",
	"project.status.active": "Active",
	"project.status.archived": "Archived",
	"project.license": "License",
	"project.stack": "Stack",
	"project.aiRole": "Role of AI",
	"project.aiRole.tool": "Development tool",
	"project.aiRole.feature": "Product feature",
	"project.aiRole.none": "No AI",
	"project.repoButton": "Repository on GitHub",
	"project.facts": "Project facts",
	"project.metrics": "By the numbers",
	"project.titleSuffix": "Project · Cristopher Scott",

	// El CV solo existe en español (spec §4.1).
	"cv.download": "Download CV (Spanish)",
};
