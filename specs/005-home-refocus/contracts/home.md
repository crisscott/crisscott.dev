# Contrato: la portada (`/` y `/en/`)

Lo que la portada expone a quien la visita, a los buscadores y a las redes. Los textos finales los aprueba Cristopher (FR-002, FR-005); aquí solo se fija su forma.

## Secciones

| Orden | `id` | `/` (hoy) | `/en/` (hoy) | Contenido |
|---|---|---|---|---|
| 1 | `hero` | ✅ | ✅ | `h1` con el propósito del sitio, párrafo corto y acciones; campo de partículas detrás |
| 2 | `latest-notes` | ✅ | — (sin notas en inglés) | `h2`, hasta 3 notas y enlace a todas las notas |
| 3 | `projects` | ✅ | ✅ | `h2`, los proyectos del idioma y enlace a todos |
| 4 | `about` | ✅ | ✅ | `h2`, párrafo, "Disponible para proyectos", experiencia, stack principal y CV |
| 5 | `contact` | ✅ | ✅ | `h2`, email, LinkedIn, GitHub y CV |

Hoy: 5 secciones con `id` en `/` y 4 en `/en/` (SC-001). Solo hay un `h1` por página, el del hero.

## Acciones del hero

| Idioma con notas | Principal | Secundaria |
|---|---|---|
| Sí (`/` hoy) | "Leer las notas" → `/notas/` | "Ver proyectos" → `/proyectos/` |
| No (`/en/` hoy) | "See projects" → `/en/projects/` | — |

El hero no tiene enlaces `mailto:` ni a `/cv.pdf`.

## Enlaces a `/cv.pdf` y al email

- `about`: botón "Descargar CV".
- `contact`: email (`mailto:`), CV, LinkedIn y GitHub.

Sin teléfono.

## Navegación

Notas · Proyectos · Sobre mí (`/#about`, `/en/#about`) · Contacto (`/#contact`, `/en/#contact`). Notas y Proyectos se ocultan si el idioma no tiene contenido (como hoy). No queda ningún enlace a `#how-i-work`, `#what-i-do`, `#stack` ni `#experience`.

## Metadatos

| Etiqueta | `/` | `/en/` |
|---|---|---|
| `<title>` | `home.title` (ES, nuevo) | `home.title` (EN, nuevo) |
| `meta description` / `og:description` | `home.description` (ES, nuevo) | `home.description` (EN, nuevo) |
| `og:image` | `/og-es.png` (nueva composición) | `/og-en.png` (nueva composición) |
| `og:image:alt` | `og.alt` (ES) | `og.alt` (EN) |
| `og:type` | `website` | `website` |

`hreflang` y `canonical` no cambian.
