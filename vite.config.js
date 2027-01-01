import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
    server: {
    port: 3003,
  },
  preview: {
    port: 3003,
    host: "0.0.0.0",
    strictPort: true,
    allowedHosts: ["whatsapp.cheon.shop"],
  },
})
