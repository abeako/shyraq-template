import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { meta } from "./src/site.meta.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// npm run build        → обычная сборка в dist/ (для Vercel, Netlify, GitHub Pages)
// npm run build:single → весь сайт одним файлом dist/index.html (можно отправить клиенту)
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "site-meta",
      transformIndexHtml: (html) =>
        html
          .replaceAll("%LANG%", meta.lang)
          .replaceAll("%TITLE%", esc(meta.title))
          .replaceAll("%DESCRIPTION%", esc(meta.description))
          .replaceAll("%THEME_COLOR%", meta.themeColor),
    },
    ...(mode === "single" ? [viteSingleFile()] : []),
  ],
  build: {
    outDir: mode === "single" ? "dist-single" : "dist",
    assetsInlineLimit: mode === "single" ? Infinity : 4096,
  },
}));
