# Historial de cambios

Todos los cambios relevantes de crisscott.dev se anotan aquí.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/es-ES/1.1.0/) y el sitio usa [Versionado Semántico](https://semver.org/lang/es/). La versión publicada se ve en el footer de todas las páginas.

## [Sin publicar]

## [3.3.13] - 2026-12-25

### Cambiado

- Asistente CFDI: el validador se puede usar como librería de Java desde Maven Central, y la ficha pasa a la versión 0.11.0.
- API de facturas CFDI: usa el validador desde Maven Central y se actualiza el número de pruebas.

## [3.3.12] - 2026-12-24

### Cambiado

- Ícono nuevo del sitio, en la pestaña del navegador y en iOS: el monograma CS, con la C clara y la S verde.

## [3.3.11] - 2026-12-24

### Cambiado

- API de facturas CFDI: cada cliente entra con su clave y solo ve sus facturas, y se publican los resultados de una prueba de carga.

## [3.3.10] - 2026-12-24

### Agregado

- Proyecto API de facturas CFDI, en español e inglés: qué resuelve, cómo probarla con Docker y qué pasa cuando algo falla.

## [3.3.9] - 2026-12-23

### Cambiado

- Texto más corto en la sección de contacto.

## [3.3.8] - 2026-12-23

### Cambiado

- "Sobre mí" ya no lleva etiqueta de estado, y el CV en inglés tiene un encabezado más corto.

## [3.3.7] - 2026-12-23

### Agregado

- Notas programadas: una nota con fecha futura no aparece en el sitio, ni en el RSS ni en el sitemap, hasta que llega su fecha. El sitio se construye y se publica solo todos los días a las 9:07 (hora de la Ciudad de México).
- Tres notas programadas: "Cuando no sabes si el dinero se movió" (5 de enero de 2027), "Una hora sin zona no es una hora" (19 de enero) y "Un kiosco no es una página web en una pantalla grande" (2 de febrero).

## [3.3.6] - 2026-12-23

### Agregado

- Nota "De Java 8 a Java 25 sin cambiar lo que hace el sistema": formatos de fecha, hilos en segundo plano y pruebas que fijan el comportamiento actual al actualizar una integración.

## [3.3.5] - 2026-12-23

### Agregado

- Nota "Dejar que una IA escriba SQL sin confiar en ella": qué le toca al modelo y qué al backend cuando un agente convierte preguntas de negocio en consultas.

## [3.3.4] - 2026-12-23

### Agregado

- Nota "Un servidor MCP no es una API con otro nombre": decisiones de diseño para que un modelo consulte reportes sin saturar su contexto ni presentar datos incompletos.

## [3.3.3] - 2026-12-23

### Agregado

- CV en inglés (`/cv-en.pdf`). La versión en inglés del sitio enlaza a este archivo.

### Cambiado

- CV en español (`/cv.pdf`) actualizado: experiencia con IA, pedidos en línea y pagos, proyectos propios y competencias al día.

## [3.3.2] - 2026-12-22

### Agregado

- Proyecto Breakout, mi primer videojuego, en español e inglés: enlace para jugarlo en el navegador, controles, características y su flujo de publicación automatizado.

### Cambiado

- La sección de proyectos se presenta como proyectos que puedes probar, no solo herramientas, y con dos proyectos la portada los muestra en dos columnas.
- La página del Asistente CFDI corresponde a su release v0.9.0: complementos de pagos, nómina, comercio exterior y Carta Porte, cifras de códigos y pruebas, comandos y datos que se envían a la IA. La nota para validar CFDI desde Claude Code usa los jars 0.9.0.

### Corregido

- Las etiquetas del stack ya no quedan pegadas al resumen en las tarjetas de proyecto.
- `domutils`, dependencia indirecta de Astro, sube a 4.1 por dos vulnerabilidades altas.

## [3.3.1] - 2026-12-18

### Corregido

- El RSS de las notas incluye el enlace a sí mismo (`atom:link rel="self"`) que recomienda el validador de feeds del W3C.

## [3.3.0] - 2026-12-18

### Agregado

- La portada muestra las tres notas más recientes después del hero: la última destacada y las otras dos en columnas, con enlace a todas las notas. En inglés la sección no aparece mientras no haya notas.
- La tarjeta del Asistente CFDI en la portada incluye un ejemplo real de su salida en la terminal.
- Sección "Sobre mí" al final de la portada: un párrafo, la experiencia resumida, la formación, el stack principal y el CV. El menú agrega el enlace "Sobre mí".

### Cambiado

- "Hablemos" pasa a una franja más compacta, con el correo, el CV y los enlaces a LinkedIn y GitHub.
- La portada abre con un hero más corto que presenta el sitio como notas técnicas y proyectos abiertos, con los botones "Leer las notas" y "Ver proyectos". El título, la descripción y la imagen para compartir de la portada cuentan lo mismo.

### Eliminado

- La portada deja las secciones "Qué hago", "Cómo trabajo con IA" y "Stack", y el menú deja el enlace "Cómo trabajo".
- La línea de tiempo de "Experiencia" desaparece: su resumen pasa a "Sobre mí".

## [3.2.0] - 2026-12-15

### Cambiado

- "Notas" es el primer enlace del menú.
- Una nota sin traducción lleva al índice de notas del otro idioma, o a su portada si no tiene notas.

### Agregado

- Primeras notas del blog: "Validar facturas CFDI desde Claude Code con un servidor MCP", "Una IA que explica pero no decide" y "Cómo construyo este sitio con specs y agentes de IA".
- Cada nota muestra su tiempo de lectura, sus etiquetas enlazadas, hasta 3 notas relacionadas y la anterior y la siguiente.
- Páginas por etiqueta (`/notas/etiquetas/<etiqueta>/` y `/en/notes/tags/<tag>/`) y la lista de etiquetas con su número en el índice de notas.
- Nuevo diseño del índice de notas y de la nota, elegido en Stitch: filas editoriales y una columna de lectura estrecha.
- Las notas declaran datos estructurados `BlogPosting` y metadatos de artículo para buscadores y redes.
- Imagen para compartir propia del blog, en español e inglés.

## [3.1.0] - 2026-12-14

### Agregado

- Sección de proyectos públicos en `/proyectos/` y `/en/projects/`. Cada proyecto tiene su página con el repositorio, la release, la licencia, el stack, el papel de la IA y una guía para probarlo; el primero es el Asistente CFDI (v0.4.0).

### Cambiado

- La portada y el menú muestran "Proyectos" en lugar de "Casos". Con un solo proyecto, la portada usa una tarjeta ancha.

### Eliminado

- Los casos de estudio (`/casos/` y `/en/case-studies/`) y los enlaces a ellos desde la experiencia laboral. Las URLs viejas redirigen con 301 a proyectos.

## [3.0.0] - 2026-12-11

### Cambiado

- Nueva identidad visual: base neutra (grafito en oscuro, blanco hueso en claro) con verde pasto como acento y café como color de detalle, en lugar de la paleta violeta y magenta de "Nocturne Editorial".
- Tipografía: Geist para texto y títulos, y JetBrains Mono para código; reemplazan a Space Grotesk e Instrument Serif.
- Esquinas más rectas en botones (8 px) y tarjetas (12 px).
- Hero nuevo "Campo de señales": titular centrado sobre un campo de partículas que derivan despacio (quieto con movimiento reducido), píldora de disponibilidad y fila de dominios. Reemplaza a la constelación.
- Navbar con el logotipo `crisscott` en mono, enlace activo marcado y fondo que aparece al hacer scroll; etiquetas, footer e idioma en JetBrains Mono; enlaces "Ver todos los casos →" y "Leer el caso →" con flecha.
- Bloques de código de los artículos con los colores de la identidad.
- Favicon, ícono para iOS e imágenes para redes sociales (Open Graph) en español e inglés con la identidad nueva.
- En desarrollo (`pnpm dev`) las notas en borrador aparecen con la etiqueta "Borrador" / "Draft"; en producción siguen sin publicarse.

## [2.2.0] - 2026-12-10

### Agregado

- La versión del sitio se ve en el footer de todas las páginas, en español e inglés, y enlaza a este historial.
- Este `CHANGELOG.md`, con el historial desde v1.0.0.
- Tags `vX.Y.Z` en git para cada versión publicada.

## [2.1.1] - 2026-12-10

### Cambiado

- El proyecto se renombra a `crisscott.dev`: nombre del paquete y enlace al repositorio en el footer.

## [2.1.0] - 2026-12-10

### Agregado

- Caso de estudio del Asistente CFDI, proyecto propio y público, en español e inglés, con enlaces al repositorio, a su release v0.1.0 y a una demo grabada.

### Cambiado

- El Asistente CFDI pasa a los casos destacados de la portada.

## [2.0.0] - 2026-12-05

Rediseño completo del sitio.

### Agregado

- Sitio bilingüe: español en `/` e inglés en `/en/`, con selector de idioma y `hreflang`.
- Sistema de diseño "Nocturne Editorial" con tema oscuro por omisión y tema claro.
- Portada con presentación, forma de trabajo, casos destacados, stack técnico y de IA, experiencia y contacto.
- Sección de casos de estudio con índice y cuatro casos en español e inglés.
- Colección de notas con índice y RSS por idioma, lista para la primera nota.
- SEO: URL canónica, Open Graph por idioma, sitemap, `robots.txt` y página 404 bilingüe.
- CI en cada Pull Request: auditoría de dependencias, revisión de tipos y build.

### Cambiado

- La identidad pasa a la de un desarrollador fullstack que usa la IA como herramienta principal y la integra en sistemas empresariales.
- Node 26 LTS y dependencias al día (Astro 7, React 19).
- npm se reemplaza por pnpm 12, con antigüedad mínima de 7 días para las dependencias, sin scripts de instalación y con política de confianza `no-downgrade`.
- Las fuentes se sirven desde el propio sitio; no hay íconos desde CDNs.
- El CV descargable ya no incluye el teléfono.

### Eliminado

- La plantilla anterior y la librería de animaciones (`framer-motion`).

## [1.0.0] - 2025-11-23

### Agregado

- Primera versión del sitio: una landing con terminal animada, construida con Astro.
- Despliegue automático a S3 con GitHub Actions e invalidación de la caché de CloudFront.

[Sin publicar]: https://github.com/crisscott/crisscott.dev/compare/v3.3.13...HEAD
[3.3.13]: https://github.com/crisscott/crisscott.dev/compare/v3.3.12...v3.3.13
[3.3.12]: https://github.com/crisscott/crisscott.dev/compare/v3.3.11...v3.3.12
[3.3.11]: https://github.com/crisscott/crisscott.dev/compare/v3.3.10...v3.3.11
[3.3.10]: https://github.com/crisscott/crisscott.dev/compare/v3.3.9...v3.3.10
[3.3.9]: https://github.com/crisscott/crisscott.dev/compare/v3.3.8...v3.3.9
[3.3.8]: https://github.com/crisscott/crisscott.dev/compare/v3.3.7...v3.3.8
[3.3.7]: https://github.com/crisscott/crisscott.dev/compare/v3.3.6...v3.3.7
[3.3.6]: https://github.com/crisscott/crisscott.dev/compare/v3.3.5...v3.3.6
[3.3.5]: https://github.com/crisscott/crisscott.dev/compare/v3.3.4...v3.3.5
[3.3.4]: https://github.com/crisscott/crisscott.dev/compare/v3.3.3...v3.3.4
[3.3.3]: https://github.com/crisscott/crisscott.dev/compare/v3.3.2...v3.3.3
[3.3.2]: https://github.com/crisscott/crisscott.dev/compare/v3.3.1...v3.3.2
[3.3.1]: https://github.com/crisscott/crisscott.dev/compare/v3.3.0...v3.3.1
[3.3.0]: https://github.com/crisscott/crisscott.dev/compare/v3.2.0...v3.3.0
[3.2.0]: https://github.com/crisscott/crisscott.dev/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/crisscott/crisscott.dev/compare/v3.0.0...v3.1.0
[3.0.0]: https://github.com/crisscott/crisscott.dev/compare/v2.2.0...v3.0.0
[2.2.0]: https://github.com/crisscott/crisscott.dev/compare/v2.1.1...v2.2.0
[2.1.1]: https://github.com/crisscott/crisscott.dev/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/crisscott/crisscott.dev/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/crisscott/crisscott.dev/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/crisscott/crisscott.dev/releases/tag/v1.0.0
