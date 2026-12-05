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
	assert.equal(run("/casos/delivery-pos/").uri, "/casos/delivery-pos/index.html");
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
