// Diccionario de español, el idioma por omisión. Sus claves definen `UiKey`:
// toda clave que se agregue aquí debe existir también en en.ts, o `pnpm check` falla.
export const es = {
	"site.name": "Cristopher Scott",
	"site.role": "Desarrollador fullstack",

	"lang.name": "Español",

	"site.tagline": "Construyo software empresarial con IA como herramienta principal, y llevo la IA a tus sistemas.",
	"og.alt": "Cristopher Scott: construyo software empresarial con IA como herramienta principal, y llevo la IA a tus sistemas.",

	"notFound.title": "Página no encontrada · Cristopher Scott",
	"notFound.heading": "Esta página no existe",
	"notFound.body": "Puede que el enlace esté roto o que la página se haya movido.",
	"notFound.home": "Ir al inicio",

	"a11y.skipToContent": "Saltar al contenido",

	"nav.label": "Principal",
	"nav.home": "Inicio",
	"nav.howIWork": "Cómo trabajo",
	"nav.cases": "Casos",
	"nav.notes": "Notas",
	"nav.contact": "Contacto",
	"nav.openMenu": "Abrir menú",
	"nav.closeMenu": "Cerrar menú",

	"theme.dark": "Tema oscuro",

	"lang.switchTo": "Read in English",

	"footer.rights": "Cristopher Scott",
	"footer.source": "Código del sitio en GitHub",
	"footer.social": "Redes y contacto",

	"home.title": "Cristopher Scott · Desarrollador fullstack",
	"home.description":
		"Portafolio de Cristopher Scott, desarrollador fullstack que usa la IA como herramienta principal de desarrollo e integra IA en sistemas empresariales.",

	"wip.body": "Este sitio se está renovando. Pronto habrá más contenido.",
	"wip.otherVersion": "Ver la versión en inglés",

	"cases.title": "Casos de estudio · Cristopher Scott",
	"cases.description":
		"Proyectos reales de Cristopher Scott: el problema, la solución, el resultado y el papel que tuvo la IA en cada uno.",
	"cases.heading": "Casos de estudio",
	"cases.intro": "Proyectos reales contados de principio a fin: el problema, la solución, el resultado y el papel que tuvo la IA.",
	"cases.read": "Leer el caso",
	"cases.otherVersion": "Read in English",

	"notes.title": "Notas · Cristopher Scott",
	"notes.description": "Notas de Cristopher Scott sobre desarrollo de software con IA, agentes e integración de sistemas.",
	"notes.heading": "Notas",
	"notes.intro": "Lo que aprendo construyendo software con IA: flujos de trabajo, agentes, integraciones y errores que vale la pena contar.",
	"notes.rss": "Suscribirse por RSS",
	"notes.rssTitle": "Notas de Cristopher Scott",
	"note.published": "Publicado el",
	"note.updated": "Actualizado el",
	"note.tags": "Temas",
	"note.titleSuffix": "Notas · Cristopher Scott",
	"note.otherVersion": "Read in English",

	"case.projectFor": "Proyecto para",
	"case.ownProject": "Proyecto propio",
	"case.role": "Rol",
	"case.period": "Periodo",
	"case.results": "Resultados",
	"case.stack": "Stack",
	"case.links": "Enlaces",
	"case.aiRole": "Papel de la IA",
	"case.aiRole.tool": "IA como herramienta de desarrollo",
	"case.aiRole.feature": "IA como funcionalidad del producto",
	"case.aiRole.none": "Sin IA",
	"case.titleSuffix": "Caso de estudio · Cristopher Scott",

	"cv.download": "Descargar CV",
} as const satisfies Record<string, string>;

export type UiKey = keyof typeof es;
