# Guía de verificación: Solo proyectos públicos (v3.1.0)

## Requisitos

`nvm use`, `pnpm install` y Chrome para la revisión visual.

## 1. Construir

```bash
pnpm check && pnpm build
```

**Esperado**: 0 errores, 0 warnings y 0 hints, y el build completo.

## 2. Sin rastro de los casos privados (SC-001)

```bash
grep -rlE "/(casos|case-studies)/" dist/ || echo "ok"
grep -rlE "CRM integral para contabilidad|All-in-one CRM for accounting|Pedidos de delivery en el punto de venta|Delivery orders in the point of sale|Migración de un sistema en Oracle|Migrating an Oracle ADF|Facturación electrónica automatizada|Automated electronic invoicing" dist/ || echo "ok"
```

**Esperado**: `ok` en las dos búsquedas. El sitemap y el RSS no listan rutas viejas. La segunda búsqueda distingue mayúsculas a propósito: "CRM", "Oracle ADF" y "electronic invoicing" siguen en la experiencia laboral y en el hero, y no cuentan como rastro.

## 3. Redirecciones (SC-002)

```bash
node --test infra/cloudfront/
```

**Esperado**: todas las pruebas pasan, incluidas las 12 URLs viejas ([contracts/routes.md](contracts/routes.md)).

Tras publicar la función en AWS:

```bash
for u in /casos/ /casos/cfdi-assistant/ /casos/crm/ /en/case-studies/ /en/case-studies/cfdi-assistant/ /en/case-studies/crm/; do
  curl -sI "https://www.crisscott.dev$u" | grep -iE "^HTTP|^location"
done
```

**Esperado**: `301` con el `location` de la tabla de [data-model.md](data-model.md).

## 4. Repos públicos (SC-003)

```bash
grep -rhoE "^repo: \S+" src/content/projects | sort -u | while read -r _ url; do
  echo "$url $(curl -s -o /dev/null -w '%{http_code}' "$url")"
done
```

**Esperado**: `200` en todos.

## 5. Recorrido (historia 1)

Con `pnpm dev`:

1. Abrir `/proyectos/`. Debe haber una sola tarjeta (Asistente CFDI) con descripción, stack y enlace al repo.
2. Entrar al proyecto. Debe tener qué resuelve, instalación, demo, enlace al repo y a la release más reciente.
3. Repetir en `/en/projects/`.
4. En la portada, la sección "Proyectos" muestra una tarjeta ancha.
5. En "Experiencia" ya no hay enlaces a casos.
6. El menú dice "Proyectos" / "Projects".

## 6. Revisión visual

`/proyectos/`, la página del proyecto y la portada, a 375 px y escritorio, en claro y oscuro (12 combinaciones).

**Esperado**: Cristopher las aprueba y la página coincide con la pantalla aprobada en Stitch.

## 7. Rendimiento (SC-004)

Con `pnpm preview`, Lighthouse móvil sobre `/proyectos/` y `/proyectos/cfdi-assistant/`.

**Esperado**: Performance ≥ 95, Accessibility = 100, Best Practices ≥ 95, SEO = 100, LCP < 2,5 s y CLS < 0,1.
