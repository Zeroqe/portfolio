import { copy } from "./src/js/portfolio.js";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    {
      name: "portfolio-metadata",
      transformIndexHtml(html) {
        return html
          .replace(
            /<title>.*?<\/title>/,
            "<title>" + copy.en.title + "</title>",
          )
          .replace(
            /<meta name="description" content="[^"]*"/,
            '<meta name="description" content="' +
              copy.en.description.replaceAll('"', "&quot;") +
              '"',
          );
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
    },
  },
});
