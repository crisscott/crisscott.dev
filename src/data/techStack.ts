// Stack técnico (spec §4.2.5). Los nombres de tecnologías no se traducen; las categorías sí (src/i18n).
// `main: true` marca las de uso principal (punto lima en la landing).
import type { UiKey } from "@/i18n/utils";

export interface TechGroup {
	label: UiKey;
	icon: "server" | "layout" | "database" | "wrench";
	items: { name: string; main?: boolean }[];
}

export const techStack: TechGroup[] = [
	{
		label: "stack.backend",
		icon: "server",
		items: [
			{ name: "Java", main: true },
			{ name: "Spring Boot" },
			{ name: "Node.js" },
			{ name: "NestJS", main: true },
			{ name: "PHP (Laravel)" },
			{ name: "Python (Flask)" },
		],
	},
	{
		label: "stack.frontend",
		icon: "layout",
		items: [
			{ name: "Next.js", main: true },
			{ name: "React" },
			{ name: "TypeScript" },
			{ name: "Astro" },
			{ name: "Tailwind CSS" },
		],
	},
	{
		label: "stack.data",
		icon: "database",
		items: [{ name: "PostgreSQL", main: true }, { name: "Oracle" }, { name: "MySQL" }, { name: "MongoDB" }],
	},
	{
		label: "stack.ops",
		icon: "wrench",
		items: [{ name: "Docker" }, { name: "Git" }, { name: "Nginx" }, { name: "PM2" }, { name: "AWS (S3, CloudFront)" }],
	},
];
