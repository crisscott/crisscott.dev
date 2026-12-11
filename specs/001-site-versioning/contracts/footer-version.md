# Contrato de UI: versión en el footer

Aplica al footer de **todas** las páginas que usan `src/components/layout/Footer.astro`, en ES (`/`) y EN (`/en/`).

## Marcado esperado

Un enlace dentro del `<footer>`, junto al de "Código del sitio en GitHub":

```html
<a href="https://github.com/crisscott/crisscott.dev/blob/main/CHANGELOG.md"
   aria-label="Versión v2.2.0: historial de cambios en GitHub">v2.2.0</a>
```

En `/en/` el `aria-label` es `Version v2.2.0: changelog on GitHub`.

## Reglas

| # | Regla | Requisito |
|---|---|---|
| C1 | El texto visible es exactamente `v` + `version` de `package.json` | FR-001, FR-002 |
| C2 | `href` es `site.changelog`, nunca `#` ni vacío | FR-003, caso límite |
| C3 | El `aria-label` contiene el texto visible y dice a dónde lleva; sus palabras salen de `footer.version` y `footer.changelog` en `es.ts`/`en.ts` | FR-004, WCAG 2.5.3 |
| C4 | Se activa con clic y con teclado (es un `<a>` nativo con `href`), con el foco visible del sitio | Historia 1, escenario 2 |
| C5 | Mismo estilo que el enlace del código fuente (`text-muted`, `hover:text-text`); contraste AA en claro y oscuro | Supuestos, Principio V |
| C6 | Cero JavaScript de cliente nuevo | SC-004 |

## Claves de i18n nuevas

| Clave | `es.ts` | `en.ts` |
|---|---|---|
| `footer.version` | `Versión` | `Version` |
| `footer.changelog` | `historial de cambios en GitHub` | `changelog on GitHub` |
