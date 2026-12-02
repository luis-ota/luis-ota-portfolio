const PORT = Number(process.env.PORT || 3000);
const ROOT = new URL("./public", import.meta.url).pathname;

// Stable Instagram target for the client review: the portfolio always links to /instagram.
// If the handle changes, update only this constant (and the text in public/i18n.js).
const INSTAGRAM_URL =
  process.env.INSTAGRAM_URL || "https://www.instagram.com/isacreates.comm/";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

function cacheFor(extension: string): string {
  if (extension === ".html") return "no-cache";
  if (extension === ".css" || extension === ".js") return "public, max-age=3600";
  return "public, max-age=604800";
}

const BASE_HEADERS: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "x-frame-options": "DENY",
};

function respond(body: string, status: number, extras: Record<string, string> = {}) {
  return new Response(body, {
    status,
    headers: { "content-type": "text/plain; charset=utf-8", ...BASE_HEADERS, ...extras },
  });
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    let pathname = decodeURIComponent(url.pathname);

    if (pathname === "/instagram" || pathname === "/instagram/") {
      return new Response(null, {
        status: 302,
        headers: {
          location: INSTAGRAM_URL,
          "cache-control": "no-store",
          ...BASE_HEADERS,
        },
      });
    }

    if (pathname === "/") pathname = "/index.html";

    // The "indigo stationery" world now lives only at /creative.
    if (pathname === "/neo" || pathname === "/neo/") {
      return new Response(null, {
        status: 302,
        headers: {
          location: "/creative",
          "cache-control": "no-store",
          ...BASE_HEADERS,
        },
      });
    }
    if (pathname === "/creative" || pathname === "/creative/") {
      pathname = "/creative/index.html";
    }

    if (pathname.includes("..")) {
      return respond("Not found", 404);
    }

    const file = Bun.file(ROOT + pathname);
    if (await file.exists()) {
      const extension = pathname.slice(pathname.lastIndexOf("."));
      return new Response(file, {
        headers: {
          "content-type": MIME_TYPES[extension] || "application/octet-stream",
          "cache-control": cacheFor(extension),
          ...BASE_HEADERS,
        },
      });
    }

    return respond("Not found", 404);
  },
});

console.log(`Portfolio running at http://localhost:${server.port}`);
