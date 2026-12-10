const APPS = [
  { prefix: "/hub/accounts", origin: "https://noorpa-accounts.vercel.app" },
  { prefix: "/hub/labs", origin: "https://noorpa-pfz-lab.vercel.app" },
];

export async function onRequest({ request, next }) {
  const incoming = new URL(request.url);
  const app = APPS.find(({ prefix }) =>
    incoming.pathname === prefix ||
    incoming.pathname.startsWith(prefix + "/")
  );

  if (!app) return next();

  const suffix = incoming.pathname.slice(app.prefix.length) || "/";
  const upstream = new URL(app.origin);
  upstream.pathname = suffix;
  upstream.search = incoming.search;

  const upstreamRequest = new Request(upstream.toString(), request);
  const upstreamResponse = await fetch(upstreamRequest, { redirect: "manual" });

  // Keep redirects on the public NOORPA path instead of exposing Vercel URLs.
  const headers = new Headers(upstreamResponse.headers);
  const location = headers.get("Location");
  if (location) {
    try {
      const redirected = new URL(location, upstream.origin);
      if (redirected.origin === upstream.origin) {
        headers.set(
          "Location",
          app.prefix + (redirected.pathname === "/" ? "/" : redirected.pathname) + redirected.search + redirected.hash
        );
      }
    } catch {
      // Leave non-URL Location values unchanged.
    }
  }

  // Do not cache authenticated application responses at the edge.
  headers.set("Cache-Control", "private, no-store");
  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers
  });
}
