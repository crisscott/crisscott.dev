// Datos de SEO que una página puede pasar a <Seo> a través de sus layouts (specs/004-blog-hub, research.md §5).

/** Metadatos de un artículo (nota del blog): activan `og:type=article` y el JSON-LD `BlogPosting`. */
export interface ArticleMeta {
	/** Título del artículo, sin el sufijo del sitio. */
	headline: string;
	published: Date;
	modified?: Date;
	tags: readonly string[];
}

export interface SeoExtras {
	/** Imagen para compartir (ruta pública); por omisión, la del idioma. */
	image?: string;
	imageAlt?: string;
	article?: ArticleMeta;
}
