import { join, normalize, sep } from "node:path";

const port = Number(process.env.PORT) || 3000;
const publicDir = join(import.meta.dir, "public");
const viewsDir = join(import.meta.dir, "views");

const securityHeaders = {
  "content-security-policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
};

function page(name: string, status = 200): Response {
  return new Response(Bun.file(join(viewsDir, name)), {
    status,
    headers: { ...securityHeaders, "content-type": "text/html; charset=utf-8", "cache-control": status === 200 ? "public, max-age=300" : "no-store" },
  });
}

async function serveStatic(pathname: string): Promise<Response | undefined> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  const filePath = normalize(join(publicDir, decoded));
  if (!filePath.startsWith(publicDir + sep)) return undefined;
  const file = Bun.file(filePath);
  if (!(await file.exists())) return undefined;
  return new Response(file, { headers: { ...securityHeaders, "cache-control": "public, max-age=86400" } });
}

const server = Bun.serve({
  port,
  // GET and HEAD only; other methods fall through to fetch() and get a 405.
  routes: {
    "/": { GET: () => page("index.html"), HEAD: () => page("index.html") },
    "/healthz": { GET: () => new Response("ok"), HEAD: () => new Response("ok") },
  },
  async fetch(req) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { ...securityHeaders, allow: "GET, HEAD" } });
    }
    return (await serveStatic(new URL(req.url).pathname)) ?? page("404.html", 404);
  },
  error(error) {
    console.error(error);
    return new Response("Internal Server Error", { status: 500, headers: securityHeaders });
  },
});

console.log(`Bun server listening on ${server.url}`);
