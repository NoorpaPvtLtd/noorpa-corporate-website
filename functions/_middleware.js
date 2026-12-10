const APPS = [
  { prefix: "/hub/accounts", origin: "https://noorpa-accounts.pages.dev" },
  { prefix: "/hub/labs", origin: "https://noorpa-pfz-lab.pages.dev" },
];

function rewriteHtml(html, prefix) {
  // Keep root-relative document resources and form targets inside the proxied app.
  html = html.replace(
    /\\b(href|src|action|formaction|poster)=(["'])\\/(?!\\/)/gi,
    (match, attr, quote) => `${attr}=${quote}${prefix}/`
  );

  // A base URL also keeps relative navigation and fetch() calls in the app namespace.
  if (!/<base\\b/i.test(html)) {
    html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${prefix}/">`);
  }
  return html;
}

function rewriteLocation(location, upstreamOrigin, prefix) {
  if (!location) return location;
  try {
    const target = new URL(location, upstreamOrigin);
    if (target.origin !== upstreamOrigin) return location;
    return prefix + (target.pathname === "/" ? "/" : target.pathname) + target.search + target.hash;
  } catch {
    return location;
  }
}

export async function onRequest({ request, next }) {
  const incoming = new URL(request.url);
  const app = APPS.find(({ prefix }) =>
    incoming.pathname === prefix || incoming.pathname.startsWith(prefix + "/")
  );
  if (!app) return next();

  const suffix = incoming.pathname.slice(app.prefix.length) || "/";
  const upstream = new URL(app.origin);
  upstream.pathname = suffix;
  upstream.search = incoming.search;

  const headersIn = new Headers(request.headers);
  headersIn.set("X-Forwarded-Host", incoming.host);
  headersIn.set("X-Forwarded-Prefix", app.prefix);

  const upstreamRequest = new Request(upstream.toString(), {
    method: request.method,
    headers: headersIn,
    body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
    redirect: "manual"
  });

  const response = await fetch(upstreamRequest);
  const headers = new Headers(response.headers);
  const location = headers.get("Location");
  if (location) headers.set("Location", rewriteLocation(location, upstream.origin, app.prefix));

  headers.set("Cache-Control", "private, no-store");
  const contentType = headers.get("Content-Type") || "";
  const isHtml = contentType.toLowerCase().includes("text/html");
  const canRewriteBody = request.method !== "HEAD" && response.status !== 204 && response.status !== 304;

  if (isHtml && canRewriteBody) {
    const html = rewriteHtml(await response.text(), app.prefix);

    // The body has changed. Remove representation metadata from the upstream response
    // so the browser does not receive stale compression, length, range or validator headers.
    for (const name of [
      "Content-Length",
      "Content-Encoding",
      "Content-MD5",
      "Content-Range",
      "Accept-Ranges",
      "ETag"
    ]) headers.delete(name);

    return new Response(html, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}
