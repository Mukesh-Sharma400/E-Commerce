import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import * as checkout from "./api/checkout.js";

// On Vercel, api/checkout.js runs by itself. This runs it on your computer too.
function localApi() {
  const useApi = (server) => {
    server.middlewares.use("/api/checkout", async (req, res) => {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const handler = checkout[req.method];
      const response = handler
        ? await handler(
            new Request(
              new URL(req.originalUrl, `http://${req.headers.host}`),
              {
                method: req.method,
                body: chunks.length ? Buffer.concat(chunks) : undefined,
              }
            )
          )
        : new Response(null, { status: 405 });
      res.statusCode = response.status;
      response.headers.forEach((value, name) => res.setHeader(name, value));
      res.end(await response.text());
    });
  };
  return {
    name: "local-api",
    configureServer: useApi,
    configurePreviewServer: useApi,
  };
}

export default defineConfig(({ mode }) => {
  // Only the server code above can see this. It never goes into the browser.
  const env = loadEnv(mode, process.cwd(), "STRIPE_");
  process.env.STRIPE_SECRET_KEY ??= env.STRIPE_SECRET_KEY;

  return {
    plugins: [react(), localApi()],
    server: { port: 3000 },
    // The first versions with light-dark(), which the colours are made with
    build: { cssTarget: ["chrome123", "firefox120", "safari17.5"] },
  };
});
