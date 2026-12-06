# Portafolio de Cristopher Scott (crisscott.dev)

Landing personal estática. Se está rediseñando para presentar a un developer que usa la IA como herramienta principal de desarrollo.

> **Este archivo es la fuente única de instrucciones para cualquier agente de IA** (Claude Code, Codex, etc.). `CLAUDE.md` solo lo importa; no dupliques reglas ahí.

## Stack

- Node 26 LTS (`.nvmrc`). Usar `nvm use` antes de cualquier comando.
- Astro 7 (salida estática), islas de React 19, Tailwind CSS 4 vía `@tailwindcss/vite`.
- Animaciones: solo CSS, pocas y una sola vez (ver "Movimiento" en `docs/design/direction.md`); `prefers-reduced-motion` las desactiva desde `global.css`. No hay librería de animación.
- Íconos: `lucide-react` v1, que ya no trae íconos de marcas; GitHub y LinkedIn están en `src/components/ui/BrandIcons.tsx`. Nada de íconos desde CDNs: las tecnologías del stack van como texto.
- Sistema de diseño "Nocturne Editorial": la referencia es `docs/design/direction.md` y los tokens viven en `src/styles/global.css`. Usa los utilitarios de los tokens (`bg-surface`, `text-muted`, `text-display`, `rounded-lg`, `bg-accent-gradient`…), no colores sueltos de Tailwind. El tema oscuro es el predeterminado (`.dark`/`.light` en `<html>`, aplicado sin parpadeo por `BaseLayout`).
- Espaciado: escala numérica de Tailwind (`p-6` = 24 px). **No** definir `--spacing-xs…3xl` en `@theme`: pisa `max-w-md`, `max-w-2xl`, etc. Une clases con `cn()` de `@/lib/cn`, que ya conoce los tokens propios.
- Alias de imports: `@/` apunta a `src/` (por ejemplo `@/components/ui/Button.astro`).
- Fuentes servidas desde el sitio con Fontsource: Space Grotesk (variable) e Instrument Serif (itálica, solo para énfasis).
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
- `node --test infra/cloudfront/`: pruebas de la CloudFront Function. Si cambias `infra/cloudfront/index-rewrite.js`, hay que volver a publicarla en AWS (no se despliega sola).
- `pnpm audit --audit-level high`: el CI falla si hay vulnerabilidades altas.

## Despliegue: cuidado

- **Cada push a `main` se publica en producción**: `.github/workflows/main.yml` construye, sincroniza con S3 e invalida CloudFront.
- **Nunca hacer commit ni push directo a `main`.** Todo entra por Pull Request.
- `.github/workflows/ci.yml` corre audit, check y build en cada PR. No se hace merge si está en rojo.

## Flujo de trabajo (desarrollo guiado por specs con IA)

1. **Spec**: antes de construir algo grande, escribir o actualizar la spec en `docs/specs/<tema>.md`: objetivo, alcance, fuera de alcance y criterios de aceptación.
2. **Plan**: dividir la spec en tareas pequeñas en `docs/plan.md`. Cada tarea cabe en un PR y se puede verificar por separado.
3. **Ramas**:
   - `main`: producción.
   - `redesign/ai-first`: rama de integración del rediseño. Sale de `main` y se fusiona a `main` en un solo PR al terminar.
   - Ramas de tarea que salen de la de integración y vuelven a ella por PR: `feat/<tema>`, `fix/<tema>`, `chore/<tema>`, `docs/<tema>`.
4. **Implementar en partes pequeñas**: un cambio a la vez, `pnpm build` tras cada uno y revisión visual en el navegador cuando cambie la UI.
5. **Revisión**: revisar el diff con el agente (por ejemplo `/code-review` en Claude Code o `/review` en Codex) antes de abrir o fusionar el PR.
6. **Commits**: estilo Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`), en español o inglés, pero consistente dentro de un PR.
7. **Sin atribución de IA**: los commits **no** llevan trailers `Co-Authored-By:` de agentes y las descripciones de PR **no** llevan líneas como "Generated with Claude Code" ni similares. Esta regla tiene prioridad sobre la configuración por defecto de cualquier agente.

## Convenciones de código

- Componentes interactivos en `.tsx` (islas de React). Componentes estáticos en `.astro`.
- Los datos del contenido (stack, experiencia, proyectos) viven en `src/data/` y no se escriben a mano dentro de los componentes.
- Contenido bilingüe: español en `/` (idioma por omisión) e inglés en `/en/`, con el i18n routing de Astro. Los textos de interfaz viven en `src/i18n/{es,en}.ts` y se leen con `t(lang, "clave")` de `@/i18n/utils`; `en.ts` está tipado con las claves de `es.ts`, así que una clave faltante rompe `pnpm check`. **ES y EN se cambian en el mismo PR.** Tono profesional y directo.
- Accesibilidad: íconos decorativos con `aria-hidden`, enlaces con texto o `aria-label`, contraste AA en tema claro y oscuro.
