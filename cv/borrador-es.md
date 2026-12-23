# Cristopher Ettienne Scott Mendoza

**Desarrollador Backend / Full Stack · Integraciones empresariales e IA aplicada**

Puebla, México · crisscottmendoza@gmail.com · [crisscott.dev](https://crisscott.dev) · [github.com/crisscott](https://github.com/crisscott) · [linkedin.com/in/crisscott](https://www.linkedin.com/in/crisscott)

## Resumen

Desarrollador con más de 7 años integrando sistemas empresariales: pedidos en tiempo real, facturación CFDI y modernización de sistemas legacy, con Java, Oracle, TypeScript y Next.js. Llevo IA a software real sin dejarle las decisiones críticas: publiqué un validador de CFDI open source que funciona como servidor MCP, donde la validación es determinista y el modelo solo explica.

## Competencias

- **Backend:** Java (8 a 25), Spring Boot, Hibernate, Node.js, Python (Flask), PHP (Laravel)
- **Frontend y móvil:** TypeScript, React, Next.js, Astro, React Native (Expo)
- **IA aplicada:** servidores MCP, Claude API, desarrollo con agentes (Claude Code, Codex), desarrollo guiado por specs (GitHub Spec Kit)
- **Datos:** Oracle (PL/SQL), PostgreSQL, MySQL, SQLite, Firebird
- **Integraciones:** REST, SOAP, webhooks, RMI, SAP, SAT (CFDI 4.0)
- **Entrega y calidad:** GitHub Actions, AWS (S3, CloudFront), Docker, Nginx, PM2, Maven, JUnit, Jest, Playwright

## Experiencia

### Analista Programador · Grupo Telnet
*Enero 2023 – actualidad · Puebla, México*

**Integración de delivery (DiDi, Rappi, Uber Eats) con punto de venta**
- Diseñé e implementé el backend en Java 8 que procesa pedidos en tiempo real por webhooks, con procesamiento asíncrono (ThreadPoolExecutor) para no bloquear el punto de venta.
- Reduje el tiempo de procesamiento de cada pedido de 90 a 10 segundos optimizando hilos y conexiones JDBC.
- Implementé reintentos ante fallos de webhooks y sostuve más de 50 pedidos por minuto, con comunicación RMI de menos de 200 ms.
- Persistencia en Oracle 19c con procedimientos y funciones PL/SQL que validan la consistencia transaccional.

**Modernización de sistemas legacy**
- Reemplacé un sistema Oracle ADF 11 / WebLogic por Next.js 14 y una API REST en Node.js sobre Oracle 19c, con pool de conexiones para más de 50 solicitudes concurrentes y clustering con PM2.
- Migré el sistema de reportes de ADF 11 / Java 6 a ADF 12c / Java 8.
- Refactoricé la facturación interna en la migración de CFDI 3.3 a 4.0.

**Otros sistemas**
- Sistema de pedidos internos (Next.js + Spring Boot) y de entrega de efectivo (Next.js + Flask).
- Sincronización de Oracle 19c a Firebird para Microsip (Java, JDBC).
- Mantenimiento de catálogos, nómina y asistencia en ADF 11 y PL/SQL.

### Desarrollador de Software · Criteria Inteligencia de Negocios
*Agosto 2019 – diciembre 2022 · Puebla, México*

- Automaticé la facturación desde SAP (XML con addenda, timbrado y envío de PDF): de 2 horas a 15 minutos por lote.
- Desarrollé un CRM en Laravel y MySQL para datos contables, nómina y prospectos, integrado con servicios del SAT y SAP (SOAP).

## Proyectos propios

**[Asistente CFDI](https://github.com/crisscott/cfdi-assistant)** · Java 25, MCP, Claude API · open source (MIT)
- Valida CFDI 4.0 (esquema, sello y reglas del Anexo 20) con más de 250 códigos de hallazgo; incluye los complementos de pagos, nómina, comercio exterior y Carta Porte.
- Se usa como CLI o como servidor MCP desde Claude Code, Claude Desktop y Codex, con instaladores que no requieren Java.
- Más de 1,900 pruebas automatizadas y releases publicadas desde CI en Linux, macOS y Windows.
- Privacidad por diseño: valida sin conexión y la explicación con IA es opcional y no recibe el CFDI completo.

**Finanzas** · React Native (Expo), TypeScript, SQLite · app personal para Android, repositorio privado
- App de finanzas que funciona sin internet: cuentas, tarjetas, compras a plazos, pagos recurrentes y avisos.
- Base de datos local cifrada, bloqueo con huella y copias de respaldo automáticas; los montos se calculan en centavos enteros para evitar errores de redondeo.
- Más de 690 pruebas unitarias, de integración y e2e, con el instalador de Android construido en CI.

**[crisscott.dev](https://github.com/crisscott/crisscott.dev)** · Astro, React, TypeScript, AWS
- Sitio bilingüe de notas técnicas y proyectos, con integración y despliegue continuos a S3 y CloudFront.

**[Breakout](https://github.com/crisscott/breakout)** · Godot 4, GDScript, GitHub Actions · [jugar en el navegador](https://crisscott.itch.io/breakout)
- Mi primer videojuego, terminado y publicado; cada versión se publica sola en GitHub Releases e itch.io.

## Educación

**Ingeniería en Tecnologías de la Información y Comunicaciones** · Instituto Tecnológico de Puebla · 2014 – 2019
Especialidad en Estrategias de Inteligencia de Negocios.

## Idiomas

Español (nativo) · Inglés (B2, intermedio alto)
