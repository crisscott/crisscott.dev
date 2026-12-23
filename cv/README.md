# CV

Estado al 2026-12-23 (proyectos propios al día en los dos borradores). Sirve para retomar el trabajo en otro equipo o con otro agente.

## Archivos

- `draft-en.md`: versión principal (inglés).
- `borrador-es.md`: versión en español.
- `../public/cv.pdf`: PDF en español. `../public/cv-en.pdf`: PDF en inglés. Se generan a partir de estos borradores; si cambia el texto, hay que volver a generarlos.
- `cv.css`: diseño de los PDF. Para generarlos: `pandoc -f gfm+hard_line_breaks -s -c cv.css --metadata title="CV - Cristopher Scott" borrador-es.md -o cv.html` (sin el bloque de título ni los estilos que agrega pandoc) e imprimir `cv.html` a PDF desde Chrome en tamaño carta.

## Decisiones

- Posicionamiento: backend / full stack que integra IA en sistemas empresariales (no "AI Engineer").
- Mercado: remoto internacional. Inglés B2.
- Formato: una columna, títulos estándar, sin tablas ni foto, máximo 2 páginas, mismo diseño en ES y EN.
- Dos variantes a futuro: Java e integraciones, y full stack con IA.
- Enlace para compartir: `crisscott.dev/cv.pdf` (español) y `crisscott.dev/cv-en.pdf` (inglés).
- Finanzas aparece en el CV sin enlace, porque su repositorio es privado. No se muestra como proyecto en el sitio (constitución, principio III).

## Experiencia en Grupo Telnet

- Texto aprobado por Cristopher el 2026-12-23. Describe solo sistemas en producción, sin nombres de clientes.
- "Más de 900,000 pedidos al año" sale de una consulta suya a la base de datos (últimos 12 meses, pedidos distintos de Uber Eats, Rappi y DiDi). Él aprobó publicarla.
- Se quitaron por falta de medición: 90 a 10 s, menos de 200 ms, más de 50 pedidos por minuto y más de 50 solicitudes concurrentes.
- La cifra de Criteria (2 h a 15 min) se conserva por decisión suya; no hay forma de comprobarla.

## De dónde salen las cifras de los proyectos propios

Al 2026-12-23, tomadas del repositorio y de la última corrida de CI en `main`:

- Asistente CFDI (v0.10.0): 257 códigos de hallazgo y 1,923 pruebas.
- Finanzas (v1.5.0): 666 pruebas unitarias y de integración, más 28 e2e.
- Breakout: v1.0.1, proyecto cerrado.

## Pendiente

1. Decidir si se incluye NestJS (el sitio lo lista; el CV anterior no).

## Referencias del formato y del mercado

- https://www.techinterview.org/post/3233474602/software-engineer-resume-guide/
- https://qz.com/stack-overflow-developer-survey-2026-ai-coding-tools
- https://www.cbsnews.com/news/artificial-intelligence-entry-level-role-linkedin-study/
- https://www.latojobs.com/es/salarios/mexico/desarrollador-de-software
