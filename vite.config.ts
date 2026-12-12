import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const fromRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@\/lgtm-data\//, replacement: fromRoot("./lgtm-data/") },
      { find: /^@\//, replacement: fromRoot("./src/") },
    ],
  },
  build: {
    rollupOptions: {
      input: {
        main: fromRoot("./index.html"),
        terms: fromRoot("./terms.html"),
        notFound: fromRoot("./404.html"),
      },
    },
  },
  server: {
    port: 3000,
    // 画像 API は wrangler（Pages Functions）側で動かす
    proxy: { "/api": "http://localhost:8788" },
  },
});
