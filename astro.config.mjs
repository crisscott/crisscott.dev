// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	// URL pública: base de canonical, hreflang, Open Graph y sitemap.
	site: "https://www.crisscott.dev",
	// CloudFront redirige `/ruta` → `/ruta/` (infra/cloudfront/index-rewrite.js); las URLs canónicas llevan barra final.
	trailingSlash: "always",
	// Español en `/`, inglés en `/en/` (spec §4.1). Mantener en sync con `languages` de src/i18n/utils.ts.
	i18n: {
		defaultLocale: "es",
		locales: ["es", "en"],
		routing: { prefixDefaultLocale: false },
	},
	// Bloques de código con colores de los tokens: global.css (.prose-nc pre) define las variables.
	markdown: {
		shikiConfig: { theme: "css-variables" },
	},
	integrations: [
		react(),
		mdx(),
		sitemap({
			i18n: { defaultLocale: "es", locales: { es: "es", en: "en" } },
		}),
	],
	vite: {
		plugins: [tailwind()],
	},
});
