# Spec: Anuncios no invasivos con EthicalAds

**Rama de la versión**: `006-ethical-ads`

**Versión a publicar**: v3.4.0 (MINOR: nueva funcionalidad visible)

**Creada**: 2026-12-10

**Estado**: En espera (2026-12-19)

**Por qué está en espera**: EthicalAds pide al menos 50.000 páginas vistas al mes, con excepciones ocasionales para sitios cercanos que crecen rápido ([FAQ](https://www.ethicalads.io/publishers/faq/)). Se retoma cuando el sitio se acerque a esa cifra.

**Por corregir al retomarla**: su [política](https://www.ethicalads.io/publisher-policy/) exige que el anuncio se vea sin hacer scroll, así que la opción "al final de la nota" (Historia 1) no cumple. Volver a revisar ambas páginas, porque las condiciones pueden cambiar.

**Origen**: "Monetizar con anuncios no invasivos para generar un ingreso, aunque sea pequeño."

## Contexto

Se eligió **EthicalAds** (red de Read the Docs) porque muestra un solo anuncio de texto o imagen pequeña para developers, sin cookies ni rastreo de la persona, así que no hace falta banner de consentimiento. Se descartaron Google AdSense (rastreo con cookies, consentimiento obligatorio, más peso) y Carbon Ads (solo por invitación y con mucho tráfico). EthicalAds revisa cada sitio antes de aceptarlo y considera su tráfico, por eso esta versión va al final: cuando ya hay notas publicadas que atraigan visitas.

## Escenarios de usuario y pruebas

### Historia 1: Un anuncio discreto en las notas (Prioridad: P1)

Quien lee una nota ve un solo anuncio, marcado como tal, que no interrumpe la lectura ni mueve el contenido.

**Por qué esta prioridad**: es la fuente de ingreso, y "no invasivo" es la condición.

**Prueba independiente**: en una nota publicada aparece un anuncio de EthicalAds en la posición definida, con la etiqueta "Anuncio" / "Ad", y el CLS sigue por debajo de 0,1.

**Escenarios de aceptación**:

1. **Dado** una nota, **cuando** la abro, **entonces** veo como máximo un anuncio, en un espacio reservado fuera del cuerpo del texto (al final de la nota o en el lateral en escritorio) y marcado como anuncio.
2. **Dado** que el anuncio tarda o no carga (bloqueador, red, sin inventario), **cuando** abro la nota, **entonces** la lectura no cambia y el espacio no queda como un hueco visible.
3. **Dado** la portada, los proyectos o el 404, **cuando** los abro, **entonces** no hay anuncios.

### Historia 2: Transparencia sobre los anuncios (Prioridad: P2)

Quien visita el sitio puede saber qué anuncios hay y que no se le rastrea.

**Por qué esta prioridad**: la confianza es parte de "no invasivo".

**Prueba independiente**: existe una página de privacidad en ES y EN, enlazada desde el footer, que explica los anuncios.

**Escenarios de aceptación**:

1. **Dado** el footer, **cuando** abro "Privacidad" / "Privacy", **entonces** leo qué red de anuncios se usa, qué datos recibe y que no hay cookies de rastreo.

### Casos límite

- Con `prefers-reduced-motion`, el anuncio no anima nada.
- Si EthicalAds rechaza el sitio, la versión no se publica: la spec queda en espera y se evalúa otra red en una spec nueva, sin degradar la regla VI de la constitución.
- El anuncio respeta el tema claro u oscuro del sitio.

## Requisitos

### Requisitos funcionales

- **FR-001**: Antes de implementar, Cristopher MUST solicitar el alta de crisscott.dev como publisher de EthicalAds y tener la cuenta aprobada. El alta, los datos de pago y la aceptación de términos los hace él.
- **FR-002**: Solo las páginas de nota MUST mostrar anuncios: uno por página como máximo.
- **FR-003**: El script de EthicalAds MUST cargarse de forma asíncrona y solo en páginas de nota; el resto del sitio no lo descarga.
- **FR-004**: El espacio del anuncio MUST tener tamaño reservado para que su carga no mueva el contenido.
- **FR-005**: El anuncio MUST llevar la etiqueta visible "Anuncio" / "Ad" y adaptarse a la identidad visual del sitio con las opciones de estilo que ofrece EthicalAds.
- **FR-006**: MUST existir una página de privacidad en ES y EN, enlazada desde el footer.
- **FR-007**: Las cabeceras de seguridad del sitio, si hay CSP, MUST permitir solo los dominios de EthicalAds necesarios.

## Criterios de éxito

- **SC-001**: 0 cookies de terceros al cargar una nota con el anuncio (comprobado en DevTools).
- **SC-002**: CLS < 0,1 en una nota con y sin anuncio cargado.
- **SC-003**: El presupuesto de Lighthouse de la constitución se cumple en una nota con anuncio.
- **SC-004**: 0 peticiones a dominios de EthicalAds desde la portada, los proyectos y el 404.
- **SC-005**: Tras 30 días publicados, el panel de EthicalAds registra impresiones. Se revisa a mano; no bloquea la publicación.

## Supuestos

- El ingreso esperado es pequeño y depende del tráfico; esta versión no persigue una cifra.
- Si más adelante se quieren apoyos directos (GitHub Sponsors, Ko-fi), van en otra spec.

## Fuera de alcance

- Analítica de visitas propia.
- Anuncios en la portada, los proyectos o el RSS.
- Patrocinios directos.
