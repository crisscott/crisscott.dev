import type { UiKey } from "./es";

// English dictionary. Typed against the Spanish keys: a missing or extra key fails `pnpm check`.
export const en: Record<UiKey, string> = {
	"site.name": "Cristopher Scott",

	"og.notesAlt": "Technical notes by Cristopher Scott on AI, enterprise software and development.",
	"og.alt": "Cristopher Scott: technical notes and open-source projects on AI and enterprise software.",

	"notFound.title": "Page not found · Cristopher Scott",
	"notFound.heading": "This page doesn’t exist",
	"notFound.body": "The link may be broken, or the page may have moved.",
	"notFound.home": "Go to the home page",

	"hero.titleBefore": "Technical notes and open-source projects on ",
	"hero.titleEmphasis": "AI",
	"hero.titleAfter": " and enterprise software.",
	"hero.subtitle": "I’m Cristopher Scott, a full-stack developer. I write about what I learn building software with AI agents and publish tools you can install and use.",
	"hero.ctaNotes": "Read the notes",
	"hero.ctaProjects": "See projects",
	"hero.contactSubject": "Project from crisscott.dev",

	"about.heading": "About me",
	"about.status": "Available for projects",
	"about.intro": "I’m a full-stack developer with more than 7 years of experience integrating enterprise systems: point of sale, ERP, electronic invoicing (CFDI) and delivery platforms. Today I use AI agents across the whole development cycle and write here about what I learn.",
	"about.experience": "Experience",
	"about.education": "Education",
	"about.stack": "Main stack",

	"contact.heading": "Let’s talk",
	"contact.intro":
		"Have a project, a pending integration or an open role? Write to me and I’ll get back to you as soon as I can.",
	"contact.links": "Other ways to reach me",

	"a11y.skipToContent": "Skip to content",

	"notes.draft": "Draft",
	"nav.label": "Main",
	"nav.projects": "Projects",
	"nav.notes": "Notes",
	"nav.about": "About",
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

	"home.title": "Cristopher Scott · Technical notes and open-source projects",
	"home.description": "Technical notes by Cristopher Scott on AI, agents and enterprise software, plus open-source projects you can install and use.",

	"home.latestNotes": "Latest notes",
	"home.allNotes": "All notes",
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
	"project.terminal": "Terminal example",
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
