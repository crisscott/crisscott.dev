# Contrato: tokens de diseño y componentes base

Lo que los componentes pueden dar por hecho después de v3.0.0. Los valores concretos viven en `docs/design/identity.md`; aquí está la interfaz.

## Utilitarios que siguen existiendo (FR-005)

Colores: `bg-*`, `text-*`, `border-*` y equivalentes de `bg`, `surface`, `surface-2`, `text`, `muted`, `border`, `border-strong`, `accent-from`, `accent-to`, `link`, `signal`, `on-accent`.

Otros: `bg-accent-gradient`, `text-accent-gradient`, `container-page`, `prose-nc`, `rounded-sm|md|lg|xl`, `text-display`, `text-display-sm`, `text-h2`, `text-h3`, `text-body-lg`, `text-label`, `font-sans`, `font-serif` (si la tipografía elegida conserva una familia de énfasis; si no, se quita y se cambia su único uso en `Hero.astro`).

Un componente que hoy compila con estas clases debe compilar igual después del cambio, salvo `font-serif` en el caso indicado.

## Reglas por componente (FR-006)

| Componente | Archivo | Debe cumplir |
|---|---|---|
| Navbar | `src/components/layout/Navbar.astro`, `MobileMenu.tsx`, `ThemeToggle.tsx`, `LanguagePicker.astro` | Colores de la hoja de componentes aprobada; foco visible con `link` |
| Footer | `src/components/layout/Footer.astro` | Igual que hoy en estructura (incluida la versión); colores nuevos |
| Botón | `src/components/ui/Button.astro` | Primario con el acento nuevo y `on-accent` AA; secundario con borde ≥ 3:1 |
| Tarjeta | `src/components/ui/Card.astro` | `surface` y borde nuevos; el realce usa `signal` (café) |
| Etiqueta | `src/components/ui/Tag.astro` | Texto AA sobre su fondo en ambos temas |
| Artículo | `.prose-nc` en `global.css` (casos y notas) | Enlaces, código, citas y marcadores con los tokens nuevos |
| Hero | `src/components/sections/Hero.astro` (+ `Constellation.astro` si sigue) | Composición de la variante elegida; sin colores viejos |

## Temas

- `:root, .dark` sigue siendo el tema por omisión, salvo que la dirección elegida diga lo contrario (y se documente en `identity.md`).
- El cambio de tema no parpadea: el script de `BaseLayout` no cambia.
- `prefers-reduced-motion` sigue desactivando las animaciones.

## Notas en borrador (FR-010)

| Entorno | Notas con `draft: true` |
|---|---|
| `pnpm dev` | Se generan, aparecen en el índice y muestran la etiqueta "Borrador" / "Draft" |
| `pnpm build` | No aparecen en páginas, índices, RSS ni sitemap |
