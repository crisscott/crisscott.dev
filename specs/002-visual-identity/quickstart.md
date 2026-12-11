# Guía de verificación: Identidad visual nueva (v3.0.0)

Comprueba que la versión cumple su spec. Los tokens y los componentes están en [`contracts/design-tokens.md`](contracts/design-tokens.md); las entidades, en [`data-model.md`](data-model.md).

## Requisitos

```bash
nvm use
pnpm install
```

## 1. Construir

```bash
pnpm check && pnpm build
```

**Esperado**: 0 errores y 0 warnings; el build termina.

## 2. Sin rastros de Nocturne (SC-001)

```bash
grep -rniE "#(120B24|1B1233|241942|F8F7FF|B8B0D0|FF2E93|FF6B4A|FF7AB8|D9FF00|FAF7FF|F1ECFB|1A1033|5B5275|D6146F|C73E22|B3125A)\b" src public design
```

**Esperado**: sin resultados. Revisar a ojo `public/og-*.png` y `public/apple-touch-icon.png`, que son imágenes.

## 3. Sin colores sueltos fuera de los tokens (SC-002)

```bash
grep -rnoE "#[0-9a-fA-F]{3,8}\b|rgba?\(|(bg|text|border|from|to|fill|stroke)-(red|blue|green|violet|purple|pink|gray|slate|zinc|neutral|lime|orange|amber|emerald|fuchsia|rose|white|black)(-[0-9]+)?\b" src --include='*.astro' --include='*.tsx' --include='*.ts' --include='*.mdx'
```

**Esperado**: sin resultados.

## 4. Contraste (SC-003)

Abrir `docs/design/identity.md` → "Contraste".

**Esperado**: todas las filas en AA o AAA, en ambos temas.

## 5. Notas en borrador solo en desarrollo (FR-010)

```bash
grep -rl "como-construyo-este-sitio" dist || echo "ok: el borrador no está en el build"
```

Con `pnpm dev`, abrir `/notas/` y `/notas/como-construyo-este-sitio/`.

**Esperado**: el build no contiene el borrador; en dev la nota aparece con la etiqueta "Borrador".

## 6. Revisión visual (SC-005)

Con `pnpm dev`: la portada (`/`), un caso (`/casos/cfdi-assistant/`) y la nota en borrador, a 375 px y escritorio, en tema claro y oscuro (12 combinaciones). Cambiar de tema varias veces.

**Esperado**: Cristopher aprueba las 12; no hay parpadeo al cambiar de tema ni colores de la paleta anterior; la captura de la demo CFDI se ve bien sobre el fondo nuevo.

## 7. Rendimiento (SC-004)

```bash
pnpm preview
```

Lighthouse móvil sobre `/`, `/en/` y `/casos/cfdi-assistant/`.

**Esperado**: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100, LCP < 2,5 s y CLS < 0,1. Si cambió la tipografía, sin aumento notable de bytes de fuentes respecto a v2.2.0.

## 8. Marca

Abrir `public/og-es.png`, `public/og-en.png`, `public/favicon.svg` y `public/apple-touch-icon.png`; probar la vista previa de un enlace con un validador de Open Graph tras publicar.

**Esperado**: identidad nueva, texto legible y sin colores de Nocturne.
