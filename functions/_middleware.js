const APPS = [
  { prefix: "/hub/accounts", origin: "https://noorpa-accounts.pages.dev" },
  { prefix: "/hub/labs", origin: "https://noorpa-pfz-lab.pages.dev" },
];

function rewriteHtml(html, prefix) {
  // Keep root-relative assets and form targets inside the proxied app namespace.
  html = html.replace(/\b(href|src|action|formaction)=(["'])\/(?!\/)/gi, (m, attr, q) => `${attr}=${q}${prefix}/`);
  if (!/<base\b/i.test(html)) html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${prefix}/">`);
  return html;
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
    method: request.method, headers: headersIn,
    body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
    redirect: "manual"
  });
  const response = await fetch(upstreamRequest);
  const headers = new Headers(response.headers);
  const location = headers.get("Location");
  if (location) {
    try {
      const target = new URL(location, upstream.origin);
      if (target.origin === upstream.origin) {
        headers.set("Location", app.prefix + (target.pathname === "/" ? "/" : target.pathname) + target.search + target.hash);
      }
    } catch {}
  }

  headers.set("Cache-Control", "private, no-store");
  const type = headers.get("Content-Type") || "";
  if (type.includes("text/html") && request.method !== "HEAD") {
    const html = rewriteHtml(await response.text(), app.prefix);
    headers.delete("Content-Length");
    return new Response(html, { status: response.status, statusText: response.statusText, headers });
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
