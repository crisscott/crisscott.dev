// Colores de la terminal de un proyecto (identity.md › Portada › Proyectos): sin Astro, para probarlo con `node --test`.

export type TerminalTone = "text" | "muted" | "signal" | "link";

export interface TerminalToken {
	text: string;
	tone: TerminalTone;
}

// Veredicto en mayúsculas, severidad entre corchetes y códigos de hallazgo como `IMP-002`.
const PATTERN = /(\b(?:INVÁLIDO|INVALID|VÁLIDO|VALID)\b|\[(?:error|aviso|warning)\]|\b[A-Z]+-\d{3}\b)/;

/** Parte una línea de salida en tramos con su color; el resto queda en `muted`. */
export function terminalTokens(line: string): TerminalToken[] {
	// Con un grupo de captura, `split` deja las coincidencias en las posiciones impares.
	return line
		.split(PATTERN)
		.map((text, i): TerminalToken => {
			if (i % 2 === 0) return { text, tone: "muted" };
			return { text, tone: /^[A-Z]+-\d{3}$/.test(text) ? "link" : "signal" };
		})
		.filter((token) => token.text !== "");
}
