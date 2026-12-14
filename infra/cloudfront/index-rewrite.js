// CloudFront Function (runtime cloudfront-js-2.0), evento viewer-request.
//
// El origen es S3 como bucket privado (REST), que no resuelve index.html en subcarpetas:
// sin esta función, /en/ responde 403. Astro genera cada ruta como <ruta>/index.html.
//
//   /en/            -> sirve /en/index.html
//   /casos/foo/     -> sirve /casos/foo/index.html
//   /en             -> 301 a /en/ (una sola URL canónica, con la query intacta)
//   /cv.pdf, /_astro/x.css, /rss.xml -> sin cambios (tienen extensión)
//
// Rutas de los casos de estudio de v3.0.0 (specs/003-public-projects, data-model.md › Redirecciones):
//   /casos/cfdi-assistant/              -> 301 a /proyectos/cfdi-assistant/
//   /casos/, /casos/<otro caso>/        -> 301 a /proyectos/
//   /en/case-studies/cfdi-assistant/    -> 301 a /en/projects/cfdi-assistant/
//   /en/case-studies/, /en/case-studies/<otro>/ -> 301 a /en/projects/
// Con o sin / final y conservando la query.
//
// Las rutas inexistentes siguen cayendo en el 403 de S3; la respuesta de error
// de la distribución las convierte en /404.html con estado 404.
//
// Esta copia en el repo es la referencia versionada de lo publicado en CloudFront.

// Secciones viejas → nuevas, y casos que siguen existiendo como proyecto.
var LEGACY_SECTIONS = [
	{ from: "/casos", to: "/proyectos/" },
	{ from: "/en/case-studies", to: "/en/projects/" },
];
var KEPT_PROJECTS = ["cfdi-assistant"];

function legacyTarget(uri) {
	for (var i = 0; i < LEGACY_SECTIONS.length; i++) {
		var section = LEGACY_SECTIONS[i];
		if (uri !== section.from && uri.indexOf(section.from + "/") !== 0) continue;
		var rest = uri.substring(section.from.length).replace(/^\/+|\/+$/g, "");
		if (KEPT_PROJECTS.indexOf(rest) !== -1) return section.to + rest + "/";
		return section.to;
	}
	return null;
}

function redirect(location) {
	return {
		statusCode: 301,
		statusDescription: "Moved Permanently",
		headers: {
			location: { value: location },
			"cache-control": { value: "public, max-age=3600" },
		},
	};
}

function handler(event) {
	var request = event.request;
	var uri = request.uri;

	var legacy = legacyTarget(uri);
	if (legacy) {
		return redirect(legacy + buildQueryString(request.querystring));
	}

	if (uri.endsWith("/")) {
		request.uri = uri + "index.html";
		return request;
	}

	var lastSegment = uri.substring(uri.lastIndexOf("/") + 1);
	if (lastSegment.indexOf(".") !== -1) {
		return request;
	}

	return redirect(uri + "/" + buildQueryString(request.querystring));
}

function buildQueryString(querystring) {
	var parts = [];
	for (var key in querystring) {
		var entry = querystring[key];
		var values = entry.multiValue ? entry.multiValue : [entry];
		for (var i = 0; i < values.length; i++) {
			var value = values[i].value;
			parts.push(value === "" ? key : key + "=" + value);
		}
	}
	return parts.length ? "?" + parts.join("&") : "";
}
