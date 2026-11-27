import { defineConfig } from "vitest/config";

// Served from /<repo>/ on GitHub Pages, from / everywhere else.
export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  build: { target: "es2022", assetsInlineLimit: 0 },
  test: { environment: "jsdom", include: ["tests/unit/**/*.test.ts"] },
});
