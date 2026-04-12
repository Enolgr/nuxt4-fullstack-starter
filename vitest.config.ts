import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "happy-dom",
    setupFiles: ["./app/tests/setup.ts"],
    include: ["**/*.test.ts"],
    exclude: ["node_modules", ".nuxt", "dist"],
  },
});
