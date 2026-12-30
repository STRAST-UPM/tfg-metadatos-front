// vite convierte el código de React en archivos que entiende el navegador
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({ plugins: [react()] });