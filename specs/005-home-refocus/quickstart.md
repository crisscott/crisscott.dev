# Quickstart: verificar v3.3.0

## 1. Construir y probar

```bash
pnpm check && pnpm build && node --test src/lib/
```

**Esperado**: 0 errores, 0 warnings y 0 hints; el build completo; todas las pruebas en verde.

## 2. Secciones de la portada (SC-001)

```bash
for f in dist/index.html dist/en/index.html; do
  echo "$f: $(grep -o '<section[^>]*id="[^"]*"' "$f" | sed 's/.*id="\([^"]*\)"/\1/' | tr '\n' ' ')"
done
```

**Esperado** (hoy):
- `dist/index.html: hero latest-notes projects about contact`
- `dist/en/index.html: hero projects about contact`

## 3. Sin restos (SC-003)

Claves de i18n sin uso (las que se arman con plantillas, como `` `howIWork.${step}` ``, hay que revisarlas a mano):

```bash
grep -oE '^\s+"[a-zA-Z0-9.]+"' src/i18n/es.ts | tr -d '\t "' | while read -r key; do
  grep -rqF "\"$key\"" src --include='*.astro' --include='*.ts' --include='*.tsx' --exclude-dir=i18n || echo "sin uso: $key"
done
```

Componentes y datos sin uso:

```bash
find src/components src/data -type f \( -name '*.astro' -o -name '*.tsx' -o -name '*.ts' \) | while read -r f; do
  name=$(basename "$f" | sed 's/\.[^.]*$//')
  grep -rqE "[/\"']$name(\.astro|\.tsx|\")?['\"]" src --exclude="$(basename "$f")" || echo "sin uso: $f"
done
```

Las claves `project.status.*` y `project.aiRole.*` salen como "sin uso" pero se arman con plantillas en `ProjectCard` y `ProjectPage`: se ignoran.

**Esperado**: ninguna línea "sin uso". No existen `WhatIDo`, `HowIWork`, `Stack`, `Experience` ni `aiStack`.

## 4. Recorrido (historias 1 y 2)

Con `pnpm dev`:

1. `/` muestra, en orden: hero, últimas notas, proyectos, sobre mí y contacto.
2. El hero de `/` tiene "Leer las notas" (principal) y "Ver proyectos" (secundaria); el de `/en/`, solo "See projects".
3. "Últimas notas" muestra las 3 notas más recientes con fecha, tiempo de lectura y etiquetas, y un enlace a `/notas/`.
4. "Proyectos" enlaza al repo y a la página de cada proyecto.
5. "Sobre mí" tiene un párrafo, "Disponible para proyectos", empresa, puesto y periodo de cada trabajo, el stack principal y el CV.
6. "Contacto" tiene email, LinkedIn, GitHub y CV, sin teléfono.
7. El menú dice Notas, Proyectos, Sobre mí y Contacto, y cada enlace llega a su destino en ES y EN.

## 5. Por encima del pliegue (SC-002)

En el navegador a 1280 × 800, en `/`, sin desplazarse:

```js
const fold = window.innerHeight;
const h1 = document.querySelector("#hero h1").getBoundingClientRect();
const note = document.querySelector("#latest-notes article").getBoundingClientRect();
({ fold, h1Bottom: h1.bottom, noteTop: note.top, ok: h1.bottom <= fold && note.top < fold });
```

**Esperado**: `ok: true`. La primera nota empieza por encima del pliegue (se ve al menos su fecha y su título).

## 6. Revisión visual

Portada en ES y EN, a 375 px y 1280 px, en claro y oscuro (8 combinaciones).

**Esperado**: Cristopher las aprueba y coinciden con las pantallas elegidas en Stitch.

## 7. Rendimiento (SC-004)

Con `pnpm preview`, Lighthouse móvil sobre `/` y `/en/`.

**Esperado**: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100, LCP < 2,5 s y CLS < 0,1.

## 8. Después del merge a `main`

Vista previa de Open Graph de `https://www.crisscott.dev/` y `https://www.crisscott.dev/en/` (opengraph.xyz o similar): título, descripción e imagen nuevos.
