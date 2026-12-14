// Pruebas de la CloudFront Function. Correr con: node --test infra/cloudfront/
// Carga el archivo tal cual se publica (sin exports) en un contexto aislado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./index-rewrite.js", import.meta.url), "utf8");
const context = {};
vm.runInNewContext(source, context);
const { handler } = context;

const run = (uri, querystring = {}) => handler({ request: { uri, querystring, headers: {} } });

test("la raíz se reescribe a /index.html", () => {
	assert.equal(run("/").uri, "/index.html");
});

test("una subcarpeta con / final sirve su index.html", () => {
	assert.equal(run("/en/").uri, "/en/index.html");
	assert.equal(run("/proyectos/cfdi-assistant/").uri, "/proyectos/cfdi-assistant/index.html");
});

test("los archivos con extensión no se tocan", () => {
	for (const uri of ["/cv.pdf", "/_astro/index.D3hsmImU.css", "/rss.xml", "/favicon.svg", "/404.html"]) {
		const result = run(uri);
		assert.equal(result.uri, uri);
		assert.equal(result.statusCode, undefined);
	}
});

test("una ruta sin / final redirige con 301 a la versión con /", () => {
	const result = run("/en");
	assert.equal(result.statusCode, 301);
	assert.equal(result.headers.location.value, "/en/");
});

test("la redirección conserva la query, incluidos valores múltiples y vacíos", () => {
	const result = run("/notas", {
		utm_source: { value: "linkedin" },
		tag: { value: "ia", multiValue: [{ value: "ia" }, { value: "mcp" }] },
		preview: { value: "" },
	});
	assert.equal(result.headers.location.value, "/notas/?utm_source=linkedin&tag=ia&tag=mcp&preview");
});

test("un punto en una carpeta intermedia no cuenta como extensión", () => {
	const result = run("/v1.2/docs");
	assert.equal(result.statusCode, 301);
	assert.equal(result.headers.location.value, "/v1.2/docs/");
});

// Redirecciones de los casos de estudio a proyectos (specs/003-public-projects, data-model.md › Redirecciones).
const legacy = [
	["/casos/", "/proyectos/"],
	["/casos/cfdi-assistant/", "/proyectos/cfdi-assistant/"],
	["/casos/crm/", "/proyectos/"],
	["/casos/delivery-pos/", "/proyectos/"],
	["/casos/invoicing/", "/proyectos/"],
	["/casos/adf-migration/", "/proyectos/"],
	["/en/case-studies/", "/en/projects/"],
	["/en/case-studies/cfdi-assistant/", "/en/projects/cfdi-assistant/"],
	["/en/case-studies/crm/", "/en/projects/"],
	["/en/case-studies/delivery-pos/", "/en/projects/"],
	["/en/case-studies/invoicing/", "/en/projects/"],
	["/en/case-studies/adf-migration/", "/en/projects/"],
];

test("las 12 URLs viejas de casos redirigen con 301 a proyectos", () => {
	for (const [from, to] of legacy) {
		const result = run(from);
		assert.equal(result.statusCode, 301, from);
		assert.equal(result.headers.location.value, to, from);
	}
});

test("las URLs viejas sin / final van directo al destino, sin doble redirección", () => {
	for (const [from, to] of legacy) {
		assert.equal(run(from.replace(/\/$/, "")).headers.location.value, to, from);
	}
});

test("la redirección de un caso conserva la query", () => {
	const result = run("/casos/cfdi-assistant/", { utm_source: { value: "linkedin" } });
	assert.equal(result.headers.location.value, "/proyectos/cfdi-assistant/?utm_source=linkedin");
});

test("una subruta desconocida de casos va al índice de proyectos de su idioma", () => {
	assert.equal(run("/casos/no-existe/otra/").headers.location.value, "/proyectos/");
	assert.equal(run("/en/case-studies/x/index.html").headers.location.value, "/en/projects/");
});

test("las rutas nuevas y las parecidas a las viejas no se redirigen", () => {
	assert.equal(run("/proyectos/").uri, "/proyectos/index.html");
	assert.equal(run("/en/projects/cfdi-assistant/").uri, "/en/projects/cfdi-assistant/index.html");
	assert.equal(run("/casos-de-uso/").uri, "/casos-de-uso/index.html");
	assert.equal(run("/en/case-studies.xml").uri, "/en/case-studies.xml");
});
