// Diccionario de español, el idioma por omisión. Sus claves definen `UiKey`:
// toda clave que se agregue aquí debe existir también en en.ts, o `pnpm check` falla.
export const es = {
	"site.name": "Cristopher Scott",

	"og.notesAlt": "Notas técnicas de Cristopher Scott sobre IA, software empresarial y desarrollo.",
	"og.alt": "Cristopher Scott: notas técnicas y proyectos abiertos sobre IA y software empresarial.",

	"notFound.title": "Página no encontrada · Cristopher Scott",
	"notFound.heading": "Esta página no existe",
	"notFound.body": "Puede que el enlace esté roto o que la página se haya movido.",
	"notFound.home": "Ir al inicio",

	"hero.titleBefore": "Notas técnicas y proyectos abiertos sobre ",
	"hero.titleEmphasis": "IA",
	"hero.titleAfter": " y software empresarial.",
	"hero.subtitle": "Soy Cristopher Scott, desarrollador fullstack. Escribo lo que aprendo construyendo software con agentes de IA y publico herramientas que puedes instalar y usar.",
	"hero.ctaNotes": "Leer las notas",
	"hero.ctaProjects": "Ver proyectos",
	"hero.contactSubject": "Proyecto desde crisscott.dev",

	"about.heading": "Sobre mí",
	"about.status": "Disponible para proyectos",
	"about.intro": "Soy desarrollador fullstack con más de 7 años integrando sistemas empresariales: puntos de venta, ERP, facturación electrónica (CFDI) y plataformas de delivery. Hoy uso agentes de IA en todo el ciclo de desarrollo y escribo aquí lo que aprendo.",
	"about.experience": "Experiencia",
	"about.education": "Formación",
	"about.stack": "Stack principal",

	"contact.heading": "Hablemos",
	"contact.intro":
		"¿Tienes un proyecto, una integración pendiente o una vacante? Escríbeme y te respondo en cuanto pueda.",
	"contact.links": "Otras formas de contacto",

	"a11y.skipToContent": "Saltar al contenido",

	"notes.draft": "Borrador",
	"nav.label": "Principal",
	"nav.projects": "Proyectos",
	"nav.notes": "Notas",
	"nav.about": "Sobre mí",
	"nav.contact": "Contacto",
	"nav.openMenu": "Abrir menú",
	"nav.closeMenu": "Cerrar menú",

	"theme.dark": "Tema oscuro",

	"lang.switchTo": "Read in English",

	"footer.rights": "Cristopher Scott",
	"footer.source": "Código del sitio en GitHub",
	"footer.social": "Redes y contacto",
	"footer.version": "Versión",
	"footer.changelog": "historial de cambios en GitHub",

	"home.title": "Cristopher Scott · Notas técnicas y proyectos abiertos",
	"home.description": "Notas técnicas de Cristopher Scott sobre IA, agentes y software empresarial, y proyectos de código abierto que puedes instalar y usar.",

	"home.latestNotes": "Últimas notas",
	"home.allNotes": "Todas las notas",
	"notes.title": "Notas · Cristopher Scott",
	"notes.description": "Notas de Cristopher Scott sobre desarrollo de software con IA, agentes e integración de sistemas.",
	"notes.heading": "Notas",
	"notes.intro": "Lo que aprendo construyendo software con IA: flujos de trabajo, agentes, integraciones y errores que vale la pena contar.",
	"notes.rss": "Suscribirse por RSS",
	"notes.rssTitle": "Notas de Cristopher Scott",
	"notes.eyebrow": "Notas técnicas",
	"notes.allTags": "Etiquetas",
	"note.published": "Publicado el",
	"note.minRead": "min de lectura",
	"note.back": "Notas",
	"note.related": "Notas relacionadas",
	"note.pagination": "Más notas",
	"note.previous": "Anterior",
	"note.next": "Siguiente",
	"tag.eyebrow": "Etiqueta",
	"tag.back": "Todas las notas",
	"tag.noteOne": "nota",
	"tag.noteMany": "notas",
	"tag.others": "Otras etiquetas",
	"tag.description": "Notas de Cristopher Scott sobre",
	"note.updated": "Actualizado el",
	"note.tags": "Temas",
	"note.titleSuffix": "Notas · Cristopher Scott",

	"projects.title": "Proyectos · Cristopher Scott",
	"projects.description":
		"Proyectos públicos de Cristopher Scott: herramientas con su repositorio, cómo probarlas y qué papel tiene la IA en cada una.",
	"projects.heading": "Proyectos",
	"projects.intro": "Herramientas públicas que puedes instalar y usar. Cada una tiene su repositorio, su licencia y una guía para probarla.",
	"projects.homeIntro": "Herramientas públicas que puedes instalar y usar, con su código abierto.",
	"projects.all": "Ver todos los proyectos",
	"project.terminal": "Ejemplo en la terminal",
	"projects.view": "Ver el proyecto",
	"projects.repo": "Repositorio",
	"projects.otherVersion": "Read in English",

	"project.label": "Proyecto",
	"project.status": "Estado",
	"project.status.active": "Activo",
	"project.status.archived": "Archivado",
	"project.license": "Licencia",
	"project.stack": "Stack",
	"project.aiRole": "Papel de la IA",
	"project.aiRole.tool": "Herramienta de desarrollo",
	"project.aiRole.feature": "Funcionalidad del producto",
	"project.aiRole.none": "Sin IA",
	"project.repoButton": "Repositorio en GitHub",
	"project.facts": "Ficha del proyecto",
	"project.metrics": "En números",
	"project.titleSuffix": "Proyecto · Cristopher Scott",

	"cv.download": "Descargar CV",
} as const satisfies Record<string, string>;

export type UiKey = keyof typeof es;
