# Research: Solo proyectos públicos (v3.1.0)

## 1. Redirecciones 301 de las URLs viejas

- **Decisión**: en la CloudFront Function `infra/cloudfront/index-rewrite.js`, con una tabla de rutas viejas a nuevas, antes de la lógica actual. Toda ruta que empiece con `/casos` o `/en/case-studies`, con o sin `/` final, responde 301:
  - el caso CFDI va a su proyecto;
  - los índices y los 4 casos privados van al índice de proyectos de su idioma;
  - cualquier otra subruta va al índice.
- **Razón**: es el único lugar del stack que da un 301 real en un sitio estático en S3 (aclaración del 2026-12-12). La función ya se versiona y tiene pruebas con `node:test`.
- **Operación**: la función no se despliega con el sitio. Después del merge a `main`, Cristopher la publica en AWS (CloudFront → Functions → `index-rewrite` → Publish), y luego se comprueba con `curl -I`. El PR final lo recuerda.
- **Alternativas descartadas**:
  - `redirects` de Astro: genera HTML con meta refresh, no un 301.
  - Reglas de redirección del bucket S3: el origen es REST privado con OAC, y esas reglas solo aplican al endpoint de sitio web.

## 2. Colección `projects` en lugar de renombrar `cases`

- **Decisión**: colección nueva `projects` en `src/content/projects/{es,en}/<slug>.mdx`. El esquema está en [contracts/project-schema.md](contracts/project-schema.md): `repo` es obligatorio y debe ser de `https://github.com/`, y se agregan `release`, `demo`, `license` y `status`. Se quitan `client`, `role`, `period` y `featured`.
- **Razón**:
  - El propósito cambia: un caso cuenta qué se hizo para alguien y un proyecto, qué puedes usar tú.
  - Un esquema que exige `repo` hace cumplir el Principio III en `pnpm check`: un proyecto sin repo no compila.
- **Transición**: durante una tarea conviven `cases` y `projects`, para que cada PR deje el sitio construible. Luego se borra `cases` completo.

## 3. Contenido del Asistente CFDI

- **Decisión**: reescribir el `.mdx` actual (ES y EN) con el enfoque de "cómo lo usas", en este orden:
  1. qué resuelve;
  2. instalación o prueba rápida (comandos del README del repo);
  3. uso desde la terminal y como servidor MCP;
  4. la demo;
  5. qué hace y qué no hace la IA;
  6. el stack.
- **Datos**: se comprueban contra el repo antes de publicar:
  - la release vigente es **v0.2.0** (el caso actual enlaza la v0.1.0);
  - la licencia es MIT;
  - 23 códigos de hallazgo y 261 pruebas se vuelven a contar en el repo, y si cambiaron se actualizan.
- **Razón**: Principio III, no publicar métricas sin confirmar. El contenido se reutiliza (supuesto de la spec), no se escribe desde cero.

## 4. Slugs y rutas

- **Decisión**: el slug es el nombre del archivo y es igual en los dos idiomas (`cfdi-assistant`). La sección se traduce en `i18n/utils.ts` (`proyectos` ↔ `projects`), igual que hoy `casos` ↔ `case-studies`.
- **Razón**: reutiliza `localizePath` y `translatePath` sin lógica nueva. El selector de idioma sigue funcionando.

## 5. Portada con un solo proyecto

- **Decisión**: `FeaturedProjects` lee todos los proyectos del idioma por `order`.
  - Con 1, renderiza `ProjectCard` en su variante ancha: dos columnas en escritorio (texto y stack a la izquierda; enlaces "Ver el proyecto →" y "Repositorio" a la derecha) y una columna en móvil.
  - Con 2 o más, usa la cuadrícula actual de 3 columnas.
  - Con 0, la sección y el enlace del menú no se renderizan.
- **Razón**: aclaración del 2026-12-12. La variante ancha usa las piezas aprobadas en la hoja de componentes de v3.0.0 (tarjeta, etiqueta, enlace con flecha), así que no necesita otra ronda de Stitch.

## 6. Diseño de la página de proyecto en Stitch

- **Decisión**: una generación de escritorio en el proyecto de Stitch de v3.0.0 (`projects/17685696584201812217`), con el sistema de diseño "crisscott.dev v3 · base neutra", hasta 3 variantes. Luego la variante elegida pasa a móvil. Debe incluir:
  - cabecera con nombre, resumen y botones "Repositorio" (primario) y "Release v0.2.0" (secundario);
  - ficha con licencia, estado, stack y papel de la IA;
  - cuerpo de artículo;
  - bloque de código para la instalación;
  - la captura de la demo.
- **Registro**: los IDs de pantalla y los valores aprobados se anotan en `docs/design/identity.md` (sección "Página de proyecto"). El HTML no entra al repo.
- **Razón**: FR-005 y Principio V.

## 7. Experiencia laboral

- **Decisión**: `src/data/experience.ts` pierde el campo `cases`, y `Experience.astro` deja de listar "Casos de este puesto". Se borra la clave `experience.cases`.
- **Razón**: los casos que enlazaba ya no existen (aclaración del 2026-12-12). La experiencia sigue sin código ni nombres internos (Principio III).
