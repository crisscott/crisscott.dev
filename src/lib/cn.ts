import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge debe conocer los tokens propios (global.css) para no confundir,
// por ejemplo, `text-display` (tamaño) con `text-muted` (color) y borrar uno de los dos.
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			color: [
				"bg", "surface", "surface-2", "text", "muted", "border", "border-strong",
				"accent-from", "accent-to", "link", "signal", "on-accent",
			],
			text: ["display", "display-sm", "h2", "h3", "body-lg", "label"],
			radius: ["sm", "md", "lg", "xl"],
		},
	},
});

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
