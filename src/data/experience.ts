// Experiencia y formación para "Sobre mí" (data-model.md › Trabajo). Textos por idioma aquí porque son datos, no interfaz.
import type { Lang } from "@/i18n/utils";

type Localized = Record<Lang, string>;

export interface Job {
	company: string;
	role: Localized;
	period: Localized;
	/** Inicio en formato ISO (año-mes), para <time>. */
	start: string;
	end?: string;
}

export interface Education {
	degree: Localized;
}

export const jobs: Job[] = [
	{
		company: "Grupo Telnet",
		role: { es: "Analista programador", en: "Programmer analyst" },
		period: { es: "ene. 2023 – actualidad", en: "Jan 2023 – present" },
		start: "2023-01",
	},
	{
		company: "Criteria Inteligencia de Negocios",
		role: { es: "Desarrollador de software", en: "Software developer" },
		period: { es: "ago. 2019 – dic. 2022", en: "Aug 2019 – Dec 2022" },
		start: "2019-08",
		end: "2022-12",
	},
];

export const education: Education = {
	degree: {
		es: "Ingeniería en Tecnologías de la Información y Comunicaciones",
		en: "B.Eng. in Information and Communication Technologies",
	},
};
