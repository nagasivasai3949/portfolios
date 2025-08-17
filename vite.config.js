import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Change base dynamically
export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === "production" ? "/devops-galaxy-portfolio/" : "/",
});
