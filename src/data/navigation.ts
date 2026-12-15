import type { UiKey } from "@/i18n/utils";

export interface NavItem {
	/** Clave del diccionario con el texto del enlace. */
	label: UiKey;
	/** Ruta en español; se localiza con `localizePath`. */
	href: string;
	/** Solo se muestra si hay notas publicadas (spec §4.4). */
	requiresNotes?: boolean;
	/** Solo se muestra si hay proyectos en el idioma (contracts/routes.md). */
	requiresProjects?: boolean;
}

// Las anclas apuntan a secciones de la landing nueva (T13–T16), con ids en inglés iguales en ES y EN.
export const navItems: NavItem[] = [
	// "Notas" va primero: el blog es la sección principal (specs/004-blog-hub, FR-006).
	{ label: "nav.notes", href: "/notas/", requiresNotes: true },
	{ label: "nav.howIWork", href: "/#how-i-work" },
	{ label: "nav.projects", href: "/proyectos/", requiresProjects: true },
	{ label: "nav.contact", href: "/#contact" },
];
