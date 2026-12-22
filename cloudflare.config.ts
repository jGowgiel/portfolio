import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .dev.vars, .env, dist/server/.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
    worker: {
        name: "portfolio",
        compatibilityDate: "2025-06-22",
        compatibilityFlags: ["nodejs_compat"],
        entrypoint: "@astrojs/cloudflare/entrypoints/server",
        observability: {
            enabled: true,
        },
        domains: ["jarodg.dev", "www.jarodg.dev"],
        env: {
            NODE_VERSION: bindings.text("24"),
            PNPM_VERSION: bindings.text("12"),
            ASSETS: bindings.assets(),
        },
    },
});
