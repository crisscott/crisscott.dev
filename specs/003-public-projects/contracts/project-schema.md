# Contrato: esquema de la colección `projects`

Lo que `src/content.config.ts` valida en `pnpm check` (los campos y su significado están en [data-model.md](../data-model.md)):

- `repo`: `z.url()` que empieza con `https://github.com/` y no contiene `#`. Sin `repo`, el proyecto no compila (Principio III).
- `release` y `demo`: objetos `{ label: string, href: url }`, opcionales, con la misma regla sin `#`.
- `license`: texto no vacío.
- `status`: `z.enum(["active", "archived"]).default("active")`.
- `stack`: al menos un elemento.
- `aiRole`: `z.enum(["tool", "feature", "none"])`.
- `metrics`: `{ value, label }[]`, por omisión vacía.
- `order`: entero, por omisión 100.
- `lang`: `z.enum(["es", "en"])`.
- `translationKey`: texto no vacío.

Agregar un proyecto público nuevo es crear `src/content/projects/{es,en}/<slug>.mdx` con estos campos, sin tocar componentes (historia 1, escenario 3).
