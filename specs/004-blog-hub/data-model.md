# Modelo de datos: El blog como sección principal

## Nota (colección `notes`, sin cambios de esquema)

| Campo | Tipo | Regla |
|---|---|---|
| `title` | string | Obligatorio |
| `description` | string | Obligatorio |
| `pubDate` | fecha | Obligatorio; ordena el índice y define la anterior y la siguiente |
| `updatedDate` | fecha | Opcional; se muestra y va a `dateModified` |
| `tags` | string[] | Por omisión `[]`; texto visible tal cual se escribe |
| `lang` | `es` \| `en` | Obligatorio |
| `translationKey` | string | Opcional; empareja traducciones |
| `draft` | boolean | Por omisión `false`; en el build no genera nada |

FR-008: no se agregan campos obligatorios.

### Derivados (en el build)

| Dato | Cálculo |
|---|---|
| Nota.`readingMinutes` | `max(1, ceil(palabras(body) / 200))` (research §2) |
| Nota.`related` | hasta 3 notas, según research §3 |
| Nota.`previous` / Nota.`next` | la publicada justo antes o después, en el mismo idioma |

## Etiqueta (derivada, por idioma)

| Campo | Regla |
|---|---|
| Etiqueta.`slug` | `tagSlug(texto)`: NFD, sin diacríticos, minúsculas, `[^a-z0-9]+` → `-`, sin `-` en los extremos |
| Etiqueta.`name` | Texto original; si varios textos comparten slug, el primero en orden alfabético |
| Etiqueta.`notes` | Notas visibles del idioma con ese slug, de la más reciente a la más vieja |
| Etiqueta.`count` | `notes.length`, siempre ≥ 1 |

- Solo existen las etiquetas usadas en notas visibles del idioma.
- La lista del índice se ordena por `count` descendente y luego por `name`.
