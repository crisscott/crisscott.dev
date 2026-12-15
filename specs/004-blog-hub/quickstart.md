# Quickstart: verificar v3.2.0

## 1. Construir y probar

```bash
pnpm check && pnpm build && node --test src/lib/
```

**Esperado**: 0 errores, 0 warnings y 0 hints; el build completo; todas las pruebas en verde.

## 2. Etiquetas (SC-002)

Cada etiqueta de cada nota publicada en `dist/` debe tener su `index.html` en `dist/notas/etiquetas/<slug>/` (o `dist/en/notes/tags/<slug>/`). Script de comprobación en `tasks.md` (T004).

**Esperado**: ninguna etiqueta sin página.

## 3. Sin JavaScript propio en la nota (SC-005)

Comparar los `<script>` de una nota en `dist/` con los de la portada: no debe haber ninguno distinto de los del tema, el idioma y la navegación, salvo el JSON-LD (`type="application/ld+json"`), que no se ejecuta.

## 4. Recorrido (historias 1 y 2)

Con `pnpm dev`:

1. "Notas" es el primer enlace del menú.
2. El índice lista las notas de la más reciente a la más vieja y muestra las etiquetas con su número de notas.
3. Una nota muestra fecha, tiempo de lectura y etiquetas enlazadas. Al final tiene relacionadas, y la anterior y la siguiente.
4. Una etiqueta lista solo sus notas, en ese idioma.
5. El selector de idioma de una nota solo en español lleva a `/en/notes/`, o a `/en/` si no hay notas en inglés.
6. A 375 px, los bloques de código se desplazan dentro de su caja y la página no desborda.

## 5. Revisión visual

Índice, nota y etiqueta, a 375 px y escritorio, en claro y oscuro (12 combinaciones).

**Esperado**: Cristopher las aprueba y coinciden con las pantallas elegidas en Stitch.

## 6. Rendimiento (SC-004)

Con `pnpm preview`, Lighthouse móvil sobre `/notas/` y sobre una nota con código.

**Esperado**: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100, LCP < 2,5 s y CLS < 0,1.

## 7. Después del merge a `main`

- Validador de W3C (`https://validator.w3.org/feed/`) sobre `https://www.crisscott.dev/rss.xml` y, si hay notas en inglés, `/en/rss.xml` (SC-003): sin errores.
- Validador de Schema.org o de resultados enriquecidos sobre una nota: `BlogPosting` sin errores.
- Vista previa de Open Graph de una nota (opengraph.xyz o similar).
