// Diccionario de español, el idioma por omisión. Sus claves definen `UiKey`:
// toda clave que se agregue aquí debe existir también en en.ts, o `pnpm check` falla.
export const es = {
	"site.name": "Cristopher Scott",
	"site.role": "Desarrollador fullstack",

	"lang.name": "Español",
	"lang.switch": "Cambiar idioma",

	"home.title": "Cristopher Scott · Desarrollador fullstack",
	"home.description":
		"Portafolio de Cristopher Scott, desarrollador fullstack que usa la IA como herramienta principal de desarrollo e integra IA en sistemas empresariales.",

	"wip.body": "Este sitio se está renovando. Pronto habrá más contenido.",
	"wip.otherVersion": "Ver la versión en inglés",

	"cv.download": "Descargar CV",
} as const satisfies Record<string, string>;

export type UiKey = keyof typeof es;
