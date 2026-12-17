import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { redirectPath } from "./lib/i18n-urls";

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const path = url.pathname.replace(/%24/gi, "$");
      // A literal dynamic parameter is never a public document.
      if (/(?:^|\/)\$(?:slug|categoria|termo)(?:\/|$)/.test(path)) {
        return new Response("Página inexistente / Page not found.", {
          status: 410,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "X-Robots-Tag": "noindex",
          },
        });
      }
      const redirected = redirectPath(url.pathname);
      const isMainHost =
        url.hostname === "evolves.site" || url.hostname === "www.evolves.site";
      if (
        redirected ||
        (isMainHost &&
          (url.protocol !== "https:" || url.hostname !== "www.evolves.site"))
      ) {
        if (redirected) url.pathname = redirected;
        if (isMainHost) {
          url.protocol = "https:";
          url.hostname = "www.evolves.site";
          url.port = "";
        }
        return Response.redirect(url, 301);
      }

      const handler = await getServerEntry();
      let response = await handler.fetch(request, env, ctx);
      response = await normalizeCatastrophicSsrResponse(response);

      // Edge caching for fast TTFB (<50ms) on GET HTML routes
      if (request.method === "GET" && response.status === 200) {
        const ct = response.headers.get("content-type") ?? "";
        if (ct.includes("text/html")) {
          const newHeaders = new Headers(response.headers);
          newHeaders.set(
            "Cache-Control",
            "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          );
          return new Response(response.body, {
            status: response.status,
            statusText: response.statusText,
            headers: newHeaders,
          });
        }
      }

      return response;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
