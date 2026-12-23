// Pruebas de la lógica del blog: `node --test src/lib/` (Node 26 ejecuta TypeScript sin compilar).
import assert from "node:assert/strict";
import { test } from "node:test";
import { isPublished, neighbors, pickRelated, readingTime, tagSlug } from "./blog.ts";

test("tagSlug quita acentos, pasa a minúsculas y usa guiones", () => {
	assert.equal(tagSlug("Flujo de trabajo"), "flujo-de-trabajo");
	assert.equal(tagSlug("IA"), "ia");
	assert.equal(tagSlug("Árbol"), "arbol");
	assert.equal(tagSlug("C#"), "c");
	assert.equal(tagSlug("  Node.js 26  "), "node-js-26");
});

test("readingTime redondea hacia arriba con 200 palabras por minuto y da al menos 1", () => {
	assert.equal(readingTime(""), 1);
	assert.equal(readingTime("hola ".repeat(200)), 1);
	assert.equal(readingTime("hola ".repeat(201)), 2);
});

test("readingTime cuenta el código pero no los imports ni las etiquetas JSX", () => {
	const body = [
		'import { Image } from "astro:assets";',
		'export const x = 1;',
		"<figure class=\"my-10\">",
		"```sh",
		"java -jar cfdi.jar validate factura.xml",
		"```",
		"</figure>",
	].join("\n");
	// java, -jar, cfdi.jar, validate, factura.xml y "sh" de la cerca: 6 palabras.
	assert.equal(readingTime(body), 1);
	assert.equal(readingTime(`${body}\n${"palabra ".repeat(195)}`), 2);
});

test("neighbors da la nota más vieja como anterior y la más nueva como siguiente", () => {
	const list = ["nueva", "media", "vieja"];
	assert.deepEqual(neighbors(list, 1), { previous: "vieja", next: "nueva" });
	assert.deepEqual(neighbors(list, 0), { previous: "media", next: undefined });
	assert.deepEqual(neighbors(list, 2), { previous: undefined, next: "media" });
});

const note = (id: string, tags: string[], day: number) => ({ id, tags, date: new Date(Date.UTC(2026, 11, day)) });

test("pickRelated ordena por etiquetas compartidas y luego por fecha", () => {
	const current = note("actual", ["IA", "MCP"], 10);
	const candidates = [
		note("actual", ["IA", "MCP"], 10),
		note("una", ["ia"], 12),
		note("dos", ["IA", "mcp"], 1),
		note("ninguna", ["Astro"], 14),
		note("otra-una", ["MCP"], 5),
	];
	assert.deepEqual(
		pickRelated(current, candidates).map((n) => n.id),
		["dos", "una", "otra-una"],
	);
});

test("pickRelated excluye la anterior y la siguiente y completa con las más recientes", () => {
	const current = note("actual", ["IA"], 10);
	const candidates = [note("a", ["IA"], 9), note("b", [], 11), note("c", [], 3), note("d", [], 12)];
	assert.deepEqual(
		pickRelated(current, candidates, ["a", "b"]).map((n) => n.id),
		["d", "c"],
	);
});

test("pickRelated funciona con notas sin etiquetas y sin candidatas", () => {
	assert.deepEqual(pickRelated(note("x", [], 1), []), []);
	assert.deepEqual(
		pickRelated(note("x", [], 1), [note("y", [], 2)]).map((n) => n.id),
		["y"],
	);
});

test("isPublished respeta el borrador y la fecha de publicación", () => {
	const pubDate = new Date("2027-01-05T15:00:00Z");
	const before = new Date("2027-01-05T14:59:59Z");
	const after = new Date("2027-01-05T15:07:00Z");
	assert.equal(isPublished({ draft: false, pubDate }, before), false);
	assert.equal(isPublished({ draft: false, pubDate }, pubDate), true);
	assert.equal(isPublished({ draft: false, pubDate }, after), true);
	assert.equal(isPublished({ draft: true, pubDate }, after), false);
});
