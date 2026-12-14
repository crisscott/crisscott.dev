# Spec: Solo proyectos públicos

**Rama de la versión**: `003-public-projects`

**Versión a publicar**: v3.1.0 (MINOR: la sección de casos se convierte en proyectos)

**Creada**: 2026-12-10

**Estado**: Aclarada (2026-12-12)

**Origen**: "Dar visibilidad únicamente a mis trabajos en repos públicos para que la gente pueda verlos y utilizarlos. Hoy solo tengo un proyecto, así que solo se debe ver ese."

## Contexto

Hoy hay 5 casos de estudio en ES y EN. Cuatro son de empleadores y no tienen nada que la gente pueda abrir (CRM, delivery-POS, facturación y migración ADF). Solo el **Asistente CFDI** (`github.com/crisscott/cfdi-assistant`) es público. Esta versión deja solo trabajo que se puede ver y usar, y cambia el enfoque de "caso de estudio" (qué hice para alguien) a "proyecto" (qué puedes usar tú).

## Clarifications

### Session 2026-12-12

- Q: ¿Dónde viven las redirecciones 301 de `/casos/*` y `/en/case-studies/*`? → A: En la CloudFront Function (`infra/cloudfront/index-rewrite.js`), con sus pruebas; Cristopher la publica a mano en AWS después del merge a `main`.
- Q: ¿Cómo se ven los destacados de la portada con un solo proyecto público? → A: Sección "Proyectos" / "Projects" con el proyecto en una tarjeta ancha (resumen, stack, enlace al repo y a su página); con 2 o más proyectos vuelve a la cuadrícula.

## Escenarios de usuario y pruebas

### Historia 1: Ver y usar el proyecto público (Prioridad: P1)

Una persona developer entra a la sección de proyectos, entiende en segundos qué hace el Asistente CFDI y llega al repo, la demo o la release para usarlo.

**Por qué esta prioridad**: es el objetivo de la versión.

**Prueba independiente**: desde `/proyectos/` se llega al repo de GitHub, a la demo y a la release en 2 clics como máximo.

**Escenarios de aceptación**:

1. **Dado** `/proyectos/` (`/en/projects/`), **cuando** la abro, **entonces** veo una sola tarjeta: Asistente CFDI, con descripción, stack y enlace al repo.
2. **Dado** la página del proyecto, **cuando** la leo, **entonces** encuentro qué resuelve, cómo instalarlo o probarlo, la demo y el enlace al repo y a la release más reciente.
3. **Dado** que se agrega un proyecto público nuevo, **cuando** se crea su archivo de contenido, **entonces** aparece en el índice sin tocar componentes.

### Historia 2: Sin rastro de los casos privados (Prioridad: P1)

Los 4 casos de empleadores desaparecen del sitio sin dejar enlaces rotos.

**Por qué esta prioridad**: mostrar solo lo público es la regla III de la constitución.

**Prueba independiente**: `dist/` no contiene páginas ni menciones de los 4 casos, y sus URLs viejas redirigen.

**Escenarios de aceptación**:

1. **Dado** una URL vieja (`/casos/crm/`, `/en/case-studies/delivery-pos/`…), **cuando** la abro, **entonces** me redirige a `/proyectos/` o a `/en/projects/` con un 301.
2. **Dado** la URL vieja del caso CFDI (`/casos/cfdi-assistant/`), **cuando** la abro, **entonces** me redirige a la página nueva del proyecto.
3. **Dado** el sitemap y el RSS, **cuando** los reviso, **entonces** no listan URLs de `/casos/` ni `/en/case-studies/`.

### Casos límite

- La portada hoy muestra 3 casos destacados: mientras llega v3.3, la sección pasa a "Proyectos" / "Projects" y, con un solo proyecto, lo muestra en una tarjeta ancha (resumen, stack, enlace al repo y a su página); con 2 o más vuelve a la cuadrícula. Sin huecos ni tarjetas vacías.
- Si en el futuro no hubiera ningún proyecto público, la sección y su enlace del menú se ocultan.
- La experiencia laboral (empleadores y periodos) sigue en la portada; solo desaparecen los casos detallados y los enlaces a ellos desde cada empleo.

## Requisitos

### Requisitos funcionales

- **FR-001**: La colección `cases` MUST reemplazarse por una colección `projects` cuyo esquema exija `repo` (URL pública de GitHub) y permita `demo`, `release`, `license`, `status` (activo/archivado), `stack`, `summary` y `aiRole`.
- **FR-002**: Las rutas MUST pasar a `/proyectos/` y `/proyectos/<slug>/` en ES, y a `/en/projects/` y `/en/projects/<slug>/` en EN.
- **FR-003**: Los 4 casos privados (ES y EN) MUST eliminarse del repo, junto con sus textos de interfaz que ya no se usen.
- **FR-004**: Las URLs viejas de `/casos/*` y `/en/case-studies/*` MUST redirigir con 301 a su equivalente nuevo desde la CloudFront Function (`infra/cloudfront/index-rewrite.js`), con sus pruebas actualizadas (`node --test infra/cloudfront/`). Publicarla en AWS es un paso manual de Cristopher después del merge a `main`, y el PR final lo indica.
- **FR-005**: La página del proyecto MUST diseñarse en Stitch como una sola pantalla (escritorio, luego móvil) con la identidad de v3.0.0, siguiendo la regla de cambios puntuales.
- **FR-006**: El menú MUST decir "Proyectos" / "Projects" en lugar de "Casos" / "Case studies".
- **FR-007**: La sección de destacados de la portada MUST leer de `projects`, llamarse "Proyectos" / "Projects" y mostrar solo proyectos públicos: con uno, una tarjeta ancha; con 2 o más, la cuadrícula.

### Entidades clave

- **Proyecto**: nombre, resumen, repo público, demo, release, licencia, estado, stack, papel de la IA, idioma y clave de traducción.

## Criterios de éxito

- **SC-001**: `dist/` no contiene rutas de los casos eliminados (`grep -rlE "/(casos|case-studies)/" dist/` sin resultados) ni sus títulos (búsqueda sensible a mayúsculas de los 8 títulos ES y EN, ver `quickstart.md` §2). No se buscan palabras sueltas como "CRM" o "invoicing", que siguen en la experiencia laboral y en el hero.
- **SC-002**: Las 12 URLs viejas (índices y 5 casos en 2 idiomas) responden 301 al destino correcto, comprobado con las pruebas de la CloudFront Function o con `curl -I` tras publicar.
- **SC-003**: El 100 % de los proyectos del sitio tienen un `repo` que responde 200 sin autenticación.
- **SC-004**: El presupuesto de Lighthouse de la constitución se cumple en `/proyectos/` y en la página del Asistente CFDI.

## Supuestos

- El contenido del Asistente CFDI se reutiliza y se reescribe con el enfoque de "cómo lo usas", no se escribe desde cero.
- `vexara-vrm-architecture` también es público pero queda fuera por decisión de Cristopher; agregarlo después es solo un archivo de contenido.
- El propio repo `crisscott.dev` no se lista como proyecto.

## Fuera de alcance

- Leer los datos del repo en vivo desde la API de GitHub (estrellas, última release). Si se quiere, va en otra spec.
- Rediseñar la portada (v3.3).
