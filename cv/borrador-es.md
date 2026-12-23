# Cristopher Ettienne Scott Mendoza

**Desarrollador Backend / Full Stack · Integraciones empresariales e IA aplicada**

Puebla, México · crisscottmendoza@gmail.com · [crisscott.dev](https://crisscott.dev) · [github.com/crisscott](https://github.com/crisscott) · [linkedin.com/in/crisscott](https://www.linkedin.com/in/crisscott)

## Resumen

Desarrollador con más de 7 años integrando sistemas empresariales: pedidos en línea, pagos, facturación CFDI y modernización de sistemas legacy, con Java, Oracle, Python, TypeScript y Next.js. Llevo IA a producción sin dejarle las decisiones críticas: un servidor MCP y un agente que consultan datos de ventas con reglas de acceso, y un validador de CFDI open source donde el modelo solo explica.

## Competencias

- **Backend:** Java (8 a 25), Spring Boot, Hibernate, Node.js, Python (FastAPI), PHP (Laravel)
- **Frontend y móvil:** TypeScript, React, Next.js, Astro, React Native (Expo)
- **IA aplicada:** servidores MCP, agentes (Google ADK, Gemini), Claude API, desarrollo con agentes (Claude Code, Codex), desarrollo guiado por specs (GitHub Spec Kit)
- **Datos:** Oracle (PL/SQL), PostgreSQL, MySQL, SQLite, Firebird, Redis
- **Integraciones:** REST, SOAP, webhooks, RMI, OAuth 2.0, pagos (NetPay), SAP, SAT (CFDI 4.0)
- **Entrega y calidad:** GitHub Actions, AWS (S3, CloudFront), Docker, Nginx, PM2, Maven, JUnit, Jest, Playwright

## Experiencia

### Analista Programador · Grupo Telnet
*Enero 2023 – actualidad · Puebla, México*

**IA sobre datos empresariales**
- Desarrollé un servidor MCP (Python, FastAPI) que permite consultar ventas, compras y asistencia en Oracle desde Claude, ChatGPT y Gemini: 15 herramientas de solo lectura, OAuth 2.0 y acceso limitado a las sucursales de cada usuario.
- Desarrollé un agente (Google ADK, Gemini) que convierte preguntas de negocio en SQL y reportes con gráficas. Cada consulta se valida antes de ejecutarse: tablas permitidas y filtros obligatorios de sucursal y fecha.
- Lo integré en un dashboard de ventas en Next.js y TypeScript que también desarrollé, con verificación OTP e inicio de sesión único.

**Pedidos en línea, pagos y delivery**
- Desarrollé las integraciones de DiDi Food y Justo con el punto de venta, y desde 2024 llevo la evolución de las de Uber Eats y Rappi: reciben pedidos por webhook, los registran en Oracle 19c y los entregan a cada sucursal por RMI.
- Uber Eats, Rappi y DiDi suman más de 900,000 pedidos al año.
- Migré las cuatro a Java 25 y Tomcat 11, con más de 1,800 pruebas automatizadas y cobertura mínima en CI.
- Desarrollo principal de la plataforma de pedidos en línea (Next.js, Java), con pago con tarjeta NetPay y 3DS, y de los microservicios FastAPI de Uber Direct (entregas) y ligas de pago.
- Kiosco de autoservicio en Next.js, con aplicaciones para Windows y Android.

**Modernización y sistemas internos**
- Migré el sistema de reportes de ADF 11 / Java 6 a ADF 12c / Java 8, y la autofacturación de clientes a Java 25.
- Implementé CFDI 4.0 en la facturación interna, que usaba la versión 3.3.
- Integré ventas e inventarios de Oracle con Microsip (Java, JDBC, Firebird).
- Desarrollo y mantenimiento de los sistemas de administración y recursos humanos (Oracle ADF, PL/SQL).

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
