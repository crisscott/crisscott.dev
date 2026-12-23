// Datos de contacto y enlaces del sitio. Los textos visibles viven en src/i18n.
import pkg from "../../package.json";

const repo = "https://github.com/crisscott/crisscott.dev";

export const site = {
	github: "https://github.com/crisscott",
	linkedin: "https://www.linkedin.com/in/crisscott",
	email: "crisscottmendoza@gmail.com",
	repo,
	// CV en PDF por idioma (textos en cv/). `/cv.pdf` es el enlace que se comparte: no cambia de nombre.
	cv: { es: "/cv.pdf", en: "/cv-en.pdf" },
	// Única fuente de la versión visible: `version` de package.json, leída en build.
	version: pkg.version,
	// Sin ancla: la entrada más nueva va arriba, así que la versión actual es lo primero que se ve.
	changelog: `${repo}/blob/main/CHANGELOG.md`,
} as const;
