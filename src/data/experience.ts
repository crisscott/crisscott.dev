// Experiencia y formación (spec §4.2.6). Textos por idioma aquí porque son datos, no interfaz.
// `cases` enlaza los casos de estudio de cada puesto por su `translationKey`.
import type { Lang } from "@/i18n/utils";

type Localized = Record<Lang, string>;

export interface Job {
	company: string;
	role: Localized;
	period: Localized;
	/** Inicio en formato ISO (año-mes), para <time>. */
	start: string;
	end?: string;
	summary: Localized;
	cases: string[];
}

export interface Education {
	degree: Localized;
	school: string;
	period: string;
	specialty: Localized;
}

export const jobs: Job[] = [
	{
		company: "Grupo Telnet",
		role: { es: "Analista programador", en: "Programmer analyst" },
		period: { es: "ene. 2023 – actualidad", en: "Jan 2023 – present" },
		start: "2023-01",
		summary: {
			es: "Integración en tiempo real de DiDi Food, Rappi y Uber Eats con el punto de venta, y migración de un sistema en Oracle ADF 11 a Next.js y Node.js.",
			en: "Real-time integration of DiDi Food, Rappi and Uber Eats with the point of sale, and migration of an Oracle ADF 11 system to Next.js and Node.js.",
		},
		cases: ["delivery-pos", "adf-migration"],
	},
	{
		company: "Criteria Inteligencia de Negocios",
		role: { es: "Desarrollador de software", en: "Software developer" },
		period: { es: "ago. 2019 – dic. 2022", en: "Aug 2019 – Dec 2022" },
		start: "2019-08",
		end: "2022-12",
		summary: {
			es: "CRM integral en Laravel y MySQL, y automatización de la facturación electrónica (CFDI) conectada a SAP.",
			en: "All-in-one CRM in Laravel and MySQL, and automated electronic invoicing (CFDI) connected to SAP.",
		},
		cases: ["crm", "invoicing"],
	},
];

export const education: Education = {
	degree: {
		es: "Ingeniería en Tecnologías de la Información y Comunicaciones",
		en: "B.Eng. in Information and Communication Technologies",
	},
	school: "Instituto Tecnológico de Puebla",
	period: "2014 – 2019",
	specialty: {
		es: "Especialidad en estrategias de inteligencia de negocios",
		en: "Specialization in business intelligence strategies",
	},
};
