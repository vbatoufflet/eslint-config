import { resolve } from "path";

import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      fileName: "index",
    },
    rolldownOptions: {
      external: [
        "@eslint/compat",
        "@eslint/js",
        "@stylistic/eslint-plugin",
        "eslint-plugin-perfectionist",
        "node:url",
        "typescript-eslint",
      ],
    },
  },
});
