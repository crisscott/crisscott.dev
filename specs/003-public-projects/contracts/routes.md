# Contrato: rutas de proyectos

## Rutas que existen después de v3.1.0

| ES | EN | Contenido |
|---|---|---|
| `/proyectos/` | `/en/projects/` | Índice: todos los proyectos del idioma, por `order` |
| `/proyectos/<slug>/` | `/en/projects/<slug>/` | Página del proyecto |

- El índice y el enlace "Proyectos" / "Projects" del menú se generan solo si hay al menos un proyecto en ese idioma.
- El selector de idioma lleva de `/proyectos/x/` a `/en/projects/x/` y viceversa. Si el proyecto no existe en el otro idioma, lleva a la portada de ese idioma.
- Sitemap: incluye las rutas nuevas y ninguna de `/casos/` ni `/en/case-studies/`.

## Rutas que dejan de existir (301)

Ver la tabla de [data-model.md](../data-model.md#redirecciones-cloudfront-function). Las comprueban las pruebas de `infra/cloudfront/index-rewrite.test.mjs`:

- las 12 URLs viejas, con su destino;
- la variante sin `/` final;
- que la query se conserve;
- que una subruta desconocida vaya al índice de su idioma;
- que las rutas que no son de casos (`/`, `/en/`, `/proyectos/x/`, archivos con extensión) no cambien.

## Página del proyecto (mínimo visible)

- Nombre y resumen.
- Enlace al repo con texto visible, más release y demo si existen.
- Licencia, estado, stack y papel de la IA.
- Cuerpo con qué resuelve, cómo instalarlo o probarlo y cómo usarlo.
- Desde `/proyectos/` se llega al repo en 2 clics como máximo (historia 1).
