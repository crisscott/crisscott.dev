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
// Las rutas inexistentes siguen cayendo en el 403 de S3; la respuesta de error
// de la distribución las convierte en /404.html con estado 404.
//
// Esta copia en el repo es la referencia versionada de lo publicado en CloudFront.

function handler(event) {
	var request = event.request;
	var uri = request.uri;

	if (uri.endsWith("/")) {
		request.uri = uri + "index.html";
		return request;
	}

	var lastSegment = uri.substring(uri.lastIndexOf("/") + 1);
	if (lastSegment.indexOf(".") !== -1) {
		return request;
	}

	return {
		statusCode: 301,
		statusDescription: "Moved Permanently",
		headers: {
			location: { value: uri + "/" + buildQueryString(request.querystring) },
			"cache-control": { value: "public, max-age=3600" },
		},
	};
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
