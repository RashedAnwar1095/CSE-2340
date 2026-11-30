import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The "@" alias lets us write imports like "@/components/ui/button"
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
});
