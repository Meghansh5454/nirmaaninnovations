import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

const cspNonceMiddleware = createMiddleware({ type: "request" }).server(async ({ next }) => {
  const nonceBytes = crypto.getRandomValues(new Uint8Array(32));
  let binary = "";

  for (const byte of nonceBytes) {
    binary += String.fromCharCode(byte);
  }

  const cspNonce = btoa(binary);
  const result = await next({ context: { cspNonce } });

  // Handle a plain Response returned by downstream middleware.
  if (result instanceof Response) {
    const headers = new Headers(result.headers);
    headers.set("x-internal-csp-nonce", cspNonce);

    return new Response(result.body, {
      status: result.status,
      statusText: result.statusText,
      headers,
    });
  }

  // Handle the normal TanStack request result.
  const headers = new Headers(result.response.headers);
  headers.set("x-internal-csp-nonce", cspNonce);

  return {
    ...result,
    response: new Response(result.response.body, {
      status: result.response.status,
      statusText: result.response.statusText,
      headers,
    }),
  };
});

// Keep CSRF protection for server functions.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [cspNonceMiddleware, errorMiddleware, csrfMiddleware],
}));
