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
	"hero.status": "Available for projects",
	"hero.domains": "POS · ERP · CFDI · Delivery · AI agents",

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

	"howIWork.heading": "How I work with AI",
	"howIWork.intro":
		"This is how this very site is built. The repository is public: every spec, every task and every PR is in plain sight.",
	"howIWork.spec.title": "Spec",
	"howIWork.spec.body": "Before writing code, I define what we want to achieve, what is out of scope and how we know it is done.",
	"howIWork.plan.title": "Plan",
	"howIWork.plan.body": "The spec is split into small tasks. Each one fits in a PR and can be verified on its own.",
	"howIWork.branches.title": "One branch per task",
	"howIWork.branches.body": "Every task lives on its own branch. Nothing reaches production without a pull request.",
	"howIWork.agents.title": "AI agents",
	"howIWork.agents.body":
		"Claude Code and Codex implement the task with the spec as context, test it in the browser and open the PR.",
	"howIWork.review.title": "Review",
	"howIWork.review.body": "I review every diff, with the agent’s help, before merging. The code is my responsibility even when an agent writes it.",
	"howIWork.ci.title": "CI",
	"howIWork.ci.body": "Dependency audit, type checks and build on every PR. If it’s red, it doesn’t get merged.",
	"howIWork.repoLink": "See this site’s repository",

	"featured.heading": "Featured case studies",
	"featured.intro": "Real problems, how I solved them and the role AI played.",
	"featured.all": "See all case studies",

	"stack.heading": "Stack",
	"stack.tech": "Tech stack",
	"stack.tech.intro": "What I build with today. The ones with a dot are the ones I use most.",
	"stack.main": "Main tool",
	"stack.backend": "Backend",
	"stack.frontend": "Frontend",
	"stack.data": "Databases",
	"stack.ops": "Infrastructure and tooling",
	"stack.ai": "AI stack",
	"stack.ai.intro": "The AI tools I work with every day.",
	"stack.ai.claudeCode": "My main development agent, in the terminal and the desktop app: it implements tasks from the spec, tests in the browser and opens PRs.",
	"stack.ai.claudeDesktop": "Research, solution design and writing, connected to my tools through MCP.",
	"stack.ai.codex": "A second agent to implement and review changes, following the same repository instructions.",
	"stack.ai.mcp": "MCP servers that connect the agents to the browser, AWS and design tools such as Google Stitch.",

	"experience.heading": "Experience",
	"experience.cases": "Case studies from this role",
	"experience.education": "Education",

	"contact.heading": "Let’s talk",
	"contact.intro":
		"Have a project, a pending integration or an open role? Write to me and I’ll get back to you as soon as I can.",
	"contact.links": "Other ways to reach me",

	"a11y.skipToContent": "Skip to content",

	"notes.draft": "Draft",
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
	"footer.version": "Version",
	"footer.changelog": "changelog on GitHub",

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

	"projects.title": "Projects · Cristopher Scott",
	"projects.description":
		"Public projects by Cristopher Scott: tools with their repository, how to try them and the role AI plays in each one.",
	"projects.heading": "Projects",
	"projects.intro": "Public tools you can install and use. Each one has its repository, its license and a guide to try it.",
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
