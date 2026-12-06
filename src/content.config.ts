import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Casos de estudio (spec §4.3). Un archivo por idioma: src/content/cases/{es,en}/<slug>.mdx.
// Los dos idiomas de un caso comparten `translationKey`.
const cases = defineCollection({
	loader: glob({ base: "./src/content/cases", pattern: "{es,en}/*.{md,mdx}" }),
	schema: z.object({
		title: z.string().min(1),
		summary: z.string().min(1),
		/** Empresa para la que se hizo el proyecto ("Proyecto para …"); se omite en proyectos propios. */
		client: z.string().min(1).optional(),
		role: z.string().min(1),
		period: z.string().min(1),
		stack: z.array(z.string().min(1)).min(1),
		/** Papel de la IA: herramienta de desarrollo, funcionalidad del producto o ninguno. */
		aiRole: z.enum(["tool", "feature", "none"]),
		/** Solo métricas confirmadas por Cristopher (spec §4.3). */
		metrics: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).default([]),
		featured: z.boolean().default(false),
		/** Orden en índices y destacados (menor primero). */
		order: z.number().int().default(100),
		lang: z.enum(["es", "en"]),
		translationKey: z.string().min(1),
		/** Solo enlaces reales y públicos: nunca `#` ni repos privados. */
		links: z
			.array(
				z.object({
					label: z.string().min(1),
					href: z.url().refine((href) => !href.includes("#"), "Sin anclas vacías ni `#`"),
				}),
			)
			.optional(),
	}),
});

// Notas del blog (spec §4.4). Pueden existir en un solo idioma; `translationKey` empareja las traducidas.
const notes = defineCollection({
	loader: glob({ base: "./src/content/notes", pattern: "{es,en}/*.{md,mdx}" }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string().min(1)).default([]),
		lang: z.enum(["es", "en"]),
		translationKey: z.string().min(1).optional(),
		/** Las notas en borrador no generan páginas, ni aparecen en índices, RSS o navegación. */
		draft: z.boolean().default(false),
	}),
});

export const collections = { cases, notes };
