import type { UiKey } from "@/i18n/utils";

export interface NavItem {
	/** Clave del diccionario con el texto del enlace. */
	label: UiKey;
	/** Ruta en español; se localiza con `localizePath`. */
	href: string;
	/** Solo se muestra si hay notas publicadas (spec §4.4). */
	requiresNotes?: boolean;
}

// Las anclas apuntan a las secciones de la landing nueva (T13–T16) con ids en inglés, iguales en ES y EN.
export const navItems: NavItem[] = [
	{ label: "nav.howIWork", href: "/#how-i-work" },
	{ label: "nav.cases", href: "/#case-studies" },
	{ label: "nav.notes", href: "/notas/", requiresNotes: true },
	{ label: "nav.contact", href: "/#contact" },
];
