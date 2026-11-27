import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  server: {
    fs: {
      allow: [
        fileURLToPath(new URL("../", import.meta.url))
      ]
    },
    proxy: {
      "/opensearch": {
        target: "http://127.0.0.1:9201",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/opensearch/, "")
      }
    }
  }
});