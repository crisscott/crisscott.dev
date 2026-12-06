// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	// Español en `/`, inglés en `/en/` (spec §4.1). Mantener en sync con `languages` de src/i18n/utils.ts.
	i18n: {
		defaultLocale: "es",
		locales: ["es", "en"],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [react()],
	vite: {
		plugins: [tailwind()],
	},
});
