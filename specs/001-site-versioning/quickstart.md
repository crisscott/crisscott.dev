# Guía de verificación: Versión visible del sitio (v2.2.0)

Pasos para comprobar que la versión cumple su spec. Los detalles del marcado están en [`contracts/footer-version.md`](contracts/footer-version.md) y los de los datos en [`data-model.md`](data-model.md).

## Requisitos

```bash
nvm use
pnpm install
```

## 1. Construir

```bash
pnpm check && pnpm build
```

**Esperado**: `astro check` sin errores ni warnings, y el build termina sin errores.

## 2. Todas las páginas muestran la versión (SC-001)

```bash
grep -rL "v$(node -p 'require("./package.json").version')" dist --include='*.html'
```

**Esperado**: la salida está vacía; ningún HTML queda sin la versión. Antes del PR final, `version` sigue en `0.0.1`, así que se busca `v0.0.1`.

## 3. La versión sale solo de `package.json` (SC-003)

```bash
sed -i '' 's/"version": "[^"]*"/"version": "9.9.9-test.1"/' package.json && pnpm build && grep -c "v9.9.9-test.1" dist/index.html; git checkout package.json
```

**Esperado**: el conteo es mayor que 0 sin tocar otro archivo. `git status` queda limpio al final. Este cambio de prueba no se commitea.

## 4. El enlace y su nombre accesible

```bash
grep -o '<a[^>]*CHANGELOG.md[^>]*>[^<]*</a>' dist/index.html dist/en/index.html
```

**Esperado**: un enlace por archivo, con el `href` y el `aria-label` del contrato (en español en `/`, en inglés en `/en/`).

## 5. Revisión en el navegador

Con `pnpm dev`, abrir `/`, `/en/`, una página de caso y una nota a 375 px y en escritorio, en tema claro y oscuro.

**Esperado**: la versión se ve en el footer con el estilo del texto secundario, llega el foco con Tab y Enter abre el CHANGELOG en GitHub.

## 6. Historial (tras publicar)

```bash
git fetch --tags && git tag --list 'v*'
```

**Esperado**: exactamente `v1.0.0`, `v2.0.0`, `v2.1.0`, `v2.1.1` y `v2.2.0` (SC-002). En GitHub, `CHANGELOG.md` muestra las 5 entradas de la más nueva a la más vieja.

## 7. Rendimiento (SC-004)

Lighthouse móvil sobre `/` y una nota en `pnpm preview`.

**Esperado**: se mantiene el presupuesto del Principio VI y no aparece ningún script nuevo en la pestaña Network.
