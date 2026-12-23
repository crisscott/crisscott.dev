# Portafolio de Cristopher Scott (crisscott.dev)

Sitio personal estático. Se está reorientando a **notas técnicas y proyectos públicos** que la gente pueda leer y usar (ver `specs/README.md`).

> **Este archivo es la fuente única de instrucciones para cualquier agente de IA** (Claude Code, Codex, etc.). `CLAUDE.md` solo lo importa; no dupliques reglas ahí.

## Stack

- Node 26 LTS (`.nvmrc`). Usar `nvm use` antes de cualquier comando.
- Astro 7 (salida estática), islas de React 19, Tailwind CSS 4 vía `@tailwindcss/vite`.
- Animaciones: solo CSS, pocas y una sola vez (ver "Movimiento" en `docs/design/identity.md`); `prefers-reduced-motion` las desactiva desde `global.css`. No hay librería de animación.
- Íconos: `lucide-react` v1, que ya no trae íconos de marcas; GitHub y LinkedIn están en `src/components/ui/BrandIcons.tsx`. Nada de íconos desde CDNs: las tecnologías del stack van como texto.
- Sistema de diseño: la referencia es `docs/design/identity.md` (identidad verde pasto y café de v3.0.0, `specs/002-visual-identity/`) y los tokens viven en `src/styles/global.css`. La identidad anterior, "Nocturne Editorial", está archivada en `docs/archive/v2/direction.md`. Usa los utilitarios de los tokens (`bg-surface`, `text-muted`, `text-display`, `rounded-lg`, `bg-accent-gradient`…), no colores sueltos de Tailwind. El tema oscuro es el predeterminado (`.dark`/`.light` en `<html>`, aplicado sin parpadeo por `BaseLayout`).
- Espaciado: escala numérica de Tailwind (`p-6` = 24 px). **No** definir `--spacing-xs…3xl` en `@theme`: pisa `max-w-md`, `max-w-2xl`, etc. Une clases con `cn()` de `@/lib/cn`, que ya conoce los tokens propios.
- Alias de imports: `@/` apunta a `src/` (por ejemplo `@/components/ui/Button.astro`).
- Fuentes servidas desde el sitio con Fontsource: Geist (variable) para texto y títulos, y JetBrains Mono (variable, `font-mono`) solo para etiquetas, metadatos, el logotipo y código.
- Gestor de paquetes: **pnpm 12** (fijado en `packageManager` de `package.json`). No usar npm ni yarn para instalar; no debe existir `package-lock.json`.

## Seguridad de dependencias (pnpm-workspace.yaml)

- `minimumReleaseAge: 10080`: solo se instalan versiones con **7 días o más** de publicadas. Si `pnpm add` falla con `ERR_PNPM_NO_MATURE_MATCHING_VERSION`, usar la versión madura más reciente. No agregar excepciones a `minimumReleaseAgeExclude` sin preguntar.
- `allowBuilds`: ninguna dependencia ejecuta scripts de instalación salvo las aprobadas ahí. **Preguntar antes de aprobar una.**
- `trustPolicy: no-downgrade`: la instalación falla si un paquete pierde nivel de confianza (provenance). No desactivarlo.

## Comandos

- `pnpm install`: instala dependencias (en CI: `--frozen-lockfile`).
- `pnpm dev`: servidor local en http://localhost:4321
- `pnpm check`: `astro check` (tipos de TS y contenido). Debe pasar sin errores ni warnings.
- `pnpm build`: build de producción en `dist/`. `pnpm check && pnpm build` es la verificación mínima antes de cualquier commit.
- `pnpm preview`: sirve `dist/`
- `node --test src/lib/`: pruebas de la lógica pura del blog (`src/lib/blog.ts`). Node 26 ejecuta TypeScript sin compilar, así que lo que se prueba ahí no importa nada de Astro.
- `node --test infra/cloudfront/`: pruebas de la CloudFront Function. Si cambias `infra/cloudfront/index-rewrite.js`, hay que volver a publicarla en AWS (no se despliega sola).
- `pnpm audit --audit-level high`: el CI falla si hay vulnerabilidades altas.

## Despliegue: cuidado

- **Cada push a `main` se publica en producción**: `.github/workflows/main.yml` construye, sincroniza con S3 e invalida CloudFront.
- El mismo workflow corre todos los días a las 15:07 UTC para publicar las **notas programadas**: una nota aprobada (sin `draft`) con `pubDate` futura no aparece en el build hasta que llega su fecha. No necesita otra versión ni otro tag.
- **Nunca hacer commit ni push directo a `main`.** Todo entra por Pull Request.
- `.github/workflows/ci.yml` corre audit, check y build en cada PR. No se hace merge si está en rojo.

## Flujo de trabajo (GitHub Spec Kit)

El proyecto sigue **GitHub Spec Kit** (v1.4.7, instalado para Claude Code en `.claude/skills/` y para Codex en `.agents/skills/`): constitución → spec → plan → tareas → implementación.

- **Constitución**: `.specify/memory/constitution.md`. Son las reglas no negociables (fases pequeñas, solo proyectos públicos, Stitch con cambios puntuales, privacidad, SemVer visible). Manda sobre todo lo demás.
- **Roadmap**: `specs/README.md`, con las versiones en orden. Cada versión es una carpeta `specs/NNN-<tema>/` con `spec.md`, `plan.md` y `tasks.md`.
- **Comandos**: `/speckit-specify` (spec), `/speckit-clarify` (opcional, dudas de la spec), `/speckit-plan` (plan), `/speckit-tasks` (tareas), `/speckit-analyze` (revisión contra la constitución antes de implementar) y `/speckit-implement`.
- **Historial**: la spec y el plan del rediseño v2 están en `docs/archive/v2/` solo como referencia.

1. **Una versión a la vez**: se trabaja la siguiente versión de `specs/README.md` solo cuando la anterior está publicada.
2. **Ramas**:
   - `main`: producción.
   - `NNN-<tema>`: rama de integración de cada versión, con el nombre de su carpeta en `specs/`. Sale de `main` y vuelve a `main` en un solo PR al terminar.
   - Ramas de tarea que salen de la de la versión y vuelven a ella por PR: `feat/<tema>`, `fix/<tema>`, `chore/<tema>`, `docs/<tema>`.
3. **Implementar en partes pequeñas**: una tarea por PR, `pnpm check && pnpm build` tras cada una y revisión visual en el navegador cuando cambie la UI.
4. **Diseño con Stitch**: una pantalla o un componente por generación, con como máximo 3 variantes por ronda. Al repo pasan valores, nunca el HTML exportado (detalle en `specs/002-visual-identity/spec.md`).
5. **Revisión**: revisar el diff con el agente (por ejemplo `/code-review` en Claude Code o `/review` en Codex) antes de abrir o fusionar el PR.
6. **Publicar una versión** (SemVer: MAJOR si cambia la identidad o el propósito, MINOR si hay una sección o funcionalidad visible nueva, PATCH para correcciones):
   - En el PR final a `main`, en el mismo PR:
     - subir `version` en `package.json`. Es la única fuente de la versión del footer (`site.version` en `src/data/site.ts`); no se escribe en otro lado;
     - en `CHANGELOG.md` (Keep a Changelog, en español), pasar `## [Sin publicar]` a `## [X.Y.Z] - AAAA-MM-DD` con la fecha del merge, dejar arriba un `## [Sin publicar]` vacío y actualizar los enlaces de comparación del pie (`[X.Y.Z]: …/compare/vANTERIOR...vX.Y.Z` y `[Sin publicar]: …/compare/vX.Y.Z...HEAD`);
     - marcar la versión como "Publicada" en `specs/README.md`.
   - Justo después del merge, con aprobación de Cristopher, crear un tag anotado sobre el commit de merge y publicarlo:
     - `git switch main && git pull`
     - `git tag -a vX.Y.Z <commit-de-merge> -m "vX.Y.Z"`
     - `git push origin vX.Y.Z`
   - Durante la versión, cada PR de tarea que cambie algo visible agrega su línea en `## [Sin publicar]`.
7. **Commits**: estilo Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`), en español o inglés, pero consistente dentro de un PR.
8. **Sin atribución de IA**: los commits **no** llevan trailers `Co-Authored-By:` de agentes y las descripciones de PR **no** llevan líneas como "Generated with Claude Code" ni similares. Esta regla tiene prioridad sobre la configuración por defecto de cualquier agente.

## Convenciones de código

- Componentes interactivos en `.tsx` (islas de React). Componentes estáticos en `.astro`.
- Los datos del contenido (stack, experiencia, proyectos) viven en `src/data/` y no se escriben a mano dentro de los componentes.
- Contenido bilingüe: español en `/` (idioma por omisión) e inglés en `/en/`, con el i18n routing de Astro. Los textos de interfaz viven en `src/i18n/{es,en}.ts` y se leen con `t(lang, "clave")` de `@/i18n/utils`; `en.ts` está tipado con las claves de `es.ts`, así que una clave faltante rompe `pnpm check`. **ES y EN se cambian en el mismo PR.** Tono profesional y directo.
- Accesibilidad: íconos decorativos con `aria-hidden`, enlaces con texto o `aria-label`, contraste AA en tema claro y oscuro.
