// frontend/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // ⬇️ BU KISMI EKLEYİNİZ (Vite'a PostCSS'in nerede olduğunu söylüyoruz)
  css: {
    postcss: "./postcss.config.cjs",
  },
  // API isteği gönderebilmek için proxy ayarı ekliyoruz
  server: {
    proxy: {
      "/predict": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
        rewrite: (path) => path,
      },
    },
  },
});
