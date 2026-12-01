import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { handleContact } from "./api/_mailer.ts";

/**
 * Serves the contact endpoint during `vite dev` with exactly the same logic as
 * the Vercel function, so the form can be tested locally.
 */
function contactApiDev(mode: string): Plugin {
  const env = loadEnv(mode, ".", "");
  return {
    name: "contact-api-dev",
    configureServer(server) {
      server.middlewares.use("/api/contact", (req, res) => {
        const respond = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.setHeader("cache-control", "no-store");
          res.end(JSON.stringify(body));
        };

        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.end();
          return;
        }
        if (req.method !== "POST") {
          respond(405, { ok: false, error: "Méthode non autorisée." });
          return;
        }

        let raw = "";
        req.on("data", (chunk: Buffer) => {
          raw += chunk.toString();
          if (raw.length > 64_000) req.destroy();
        });
        req.on("end", async () => {
          let payload: Record<string, unknown> = {};
          try {
            payload = JSON.parse(raw || "{}");
          } catch {
            respond(400, { ok: false, error: "Requête invalide." });
            return;
          }
          const result = await handleContact(payload, {
            apiKey: env.RESEND_API_KEY,
            to: env.CONTACT_TO_EMAIL,
            from: env.RESEND_FROM_EMAIL,
          });
          respond(result.status, result.body);
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), contactApiDev(mode)],
  build: {
    target: "es2020",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/]node_modules[\\/](three|@react-three)[\\/]/.test(id)) return "three";
          if (/[\\/]node_modules[\\/](framer-motion|motion-dom|gsap|lenis)[\\/]/.test(id))
            return "motion";
          return undefined;
        },
      },
    },
  },
}));
