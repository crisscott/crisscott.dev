// Pruebas de los colores de la terminal: `node --test src/lib/`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { terminalTokens } from "./terminal.ts";

test("terminalTokens marca el veredicto en signal y deja el resto en muted", () => {
	assert.deepEqual(terminalTokens("retencion.xml: INVÁLIDO (1 error, 0 avisos)"), [
		{ text: "retencion.xml: ", tone: "muted" },
		{ text: "INVÁLIDO", tone: "signal" },
		{ text: " (1 error, 0 avisos)", tone: "muted" },
	]);
});

test("terminalTokens marca la severidad en signal y el código en link", () => {
	assert.deepEqual(terminalTokens("  [error] IMP-002  …/cfdi:Retencion/@Importe"), [
		{ text: "  ", tone: "muted" },
		{ text: "[error]", tone: "signal" },
		{ text: " ", tone: "muted" },
		{ text: "IMP-002", tone: "link" },
		{ text: "  …/cfdi:Retencion/@Importe", tone: "muted" },
	]);
});

test("terminalTokens no colorea palabras que solo contienen el veredicto", () => {
	assert.deepEqual(terminalTokens("INVALIDATED VALIDATE"), [{ text: "INVALIDATED VALIDATE", tone: "muted" }]);
	assert.deepEqual(terminalTokens(""), []);
});
