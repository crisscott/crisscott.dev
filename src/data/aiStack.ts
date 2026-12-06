// Stack de IA (spec §4.2.5 y decisión #3): las herramientas con las que trabaja Cristopher.
import type { UiKey } from "@/i18n/utils";

export interface AiTool {
	name: string;
	description: UiKey;
}

export const aiStack: AiTool[] = [
	{ name: "Claude Code", description: "stack.ai.claudeCode" },
	{ name: "Claude Desktop", description: "stack.ai.claudeDesktop" },
	{ name: "Codex", description: "stack.ai.codex" },
	{ name: "MCP", description: "stack.ai.mcp" },
];
