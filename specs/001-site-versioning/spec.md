# Spec: Versión visible del sitio

**Rama de la versión**: `001-site-versioning`

**Versión a publicar**: v2.2.0 (MINOR: nueva información visible, sin cambio de identidad)

**Creada**: 2026-12-10

**Estado**: Aprobada

**Origen**: "Hay que darle un control de versiones al sitio que sea visible en el footer; la actual se puede basar en el histórico de cambios."

## Contexto

El sitio no tiene versión: `package.json` dice `0.0.1` y no hay tags ni CHANGELOG. El historial real, reconstruido de los merges a `main`, es v1.0.0 (sitio original), v2.0.0 (rediseño AI-first), v2.1.0 (caso CFDI) y v2.1.1 (renombre). Esta versión va primero porque todas las siguientes se publican con su número.

## Escenarios de usuario y pruebas

### Historia 1: Ver la versión en el footer (Prioridad: P1)

Quien visita cualquier página ve en el footer en qué versión está el sitio y puede ir al detalle de cambios.

**Por qué esta prioridad**: es lo que pidió Cristopher y hace visible el avance por fases.

**Prueba independiente**: abrir `/`, `/en/`, una página de caso y una nota en el build; el footer de todas muestra `v2.2.0`.

**Escenarios de aceptación**:

1. **Dado** el sitio publicado, **cuando** abro cualquier página en ES o EN, **entonces** el footer muestra la versión con el formato `vX.Y.Z`.
2. **Dado** el footer, **cuando** activo la versión (clic o teclado), **entonces** llego al historial de cambios de esa versión.
3. **Dado** que `package.json` cambia a otra versión, **cuando** se construye el sitio, **entonces** el footer muestra el número nuevo sin editar ningún otro archivo.

### Historia 2: Historial de cambios legible (Prioridad: P2)

Cualquier persona puede leer qué cambió en cada versión, desde v1.0.0.

**Por qué esta prioridad**: el número solo sirve si se puede saber qué significa.

**Prueba independiente**: abrir `CHANGELOG.md` en GitHub y encontrar las 5 versiones (v1.0.0 a v2.2.0) con fecha y resumen.

**Escenarios de aceptación**:

1. **Dado** el repo, **cuando** abro `CHANGELOG.md`, **entonces** veo una entrada por versión, de la más nueva a la más vieja, con fecha y cambios agrupados (Agregado, Cambiado, Eliminado, Corregido).
2. **Dado** el repo en GitHub, **cuando** listo los tags, **entonces** existen `v1.0.0`, `v2.0.0`, `v2.1.0`, `v2.1.1` y `v2.2.0`, cada uno sobre el commit de merge de su publicación.

### Casos límite

- Una versión con sufijo de prerelease (`3.0.0-beta.1`) se muestra tal cual en el footer.
- Si el enlace del footer apunta a una sección del CHANGELOG que aún no existe, no debe romper el build ni quedar como `#`.

## Requisitos

### Requisitos funcionales

- **FR-001**: El footer de todas las páginas, en ES y EN, MUST mostrar la versión del sitio como `vX.Y.Z`.
- **FR-002**: La versión MUST leerse de una sola fuente (`version` de `package.json`) al construir el sitio; no se escribe a mano en componentes ni diccionarios.
- **FR-003**: La versión del footer MUST enlazar a `CHANGELOG.md` en el repo público de GitHub.
- **FR-004**: El texto que acompaña la versión (por ejemplo "Versión" / "Version") MUST existir en `es.ts` y `en.ts`, y el enlace MUST tener un nombre accesible que diga a dónde lleva.
- **FR-005**: El repo MUST tener `CHANGELOG.md` en formato Keep a Changelog, en español, con v1.0.0, v2.0.0, v2.1.0, v2.1.1 y v2.2.0.
- **FR-006**: Los tags `v1.0.0`, `v2.0.0`, `v2.1.0` y `v2.1.1` MUST crearse sobre los commits históricos correspondientes: `9ca4996` (último commit del sitio original, 2025-11-23) y los merges de los PR #25 (`b67c506`), #26 (`fe904b4`) y #28 (`30a37ab`), y `v2.2.0` sobre el merge de esta versión.
- **FR-007**: `AGENTS.md` MUST describir cómo se publica una versión: subir `version`, agregar la entrada al CHANGELOG en el mismo PR y crear el tag tras el merge.

### Entidades clave

- **Versión**: número SemVer, fecha de publicación, lista de cambios y tag de git.

## Criterios de éxito

- **SC-001**: El 100 % de las páginas generadas en `dist/` contienen la cadena `v2.2.0` en el footer (comprobable con `grep -L` sobre los `.html`).
- **SC-002**: `git tag --list 'v*'` devuelve exactamente 5 tags tras publicar.
- **SC-003**: Cambiar `version` en `package.json` y reconstruir cambia el footer sin tocar otro archivo (comprobado una vez en la rama, sin commitear el cambio de prueba).
- **SC-004**: El presupuesto de Lighthouse de la constitución se mantiene en `/` y una nota (el footer no agrega JavaScript al cliente).

## Supuestos

- El número se muestra discreto, con el mismo estilo de texto secundario del footer; su diseño definitivo llega con la identidad nueva de v3.0.0.
- No se automatiza el bump de versión ni la generación del CHANGELOG (por ejemplo con release-please); se hace a mano en el PR final de cada versión. Si se vuelve tedioso, se propone en otra spec.
- No hay página de changelog dentro del sitio; el enlace lleva a GitHub.

## Fuera de alcance

- Cambios visuales al footer más allá de agregar la versión.
- GitHub Releases con notas (los tags bastan por ahora).
