import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  base: "./", // relative asset URLs — required when Streamlit serves the build
  plugins: [react(), tailwind()],
  build: {
    outDir: "../portfolio_component/frontend/build",
    emptyOutDir: true,
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: { manualChunks: { three: ["three", "@react-three/fiber", "@react-three/drei"] } },
    },
  },
  server: { port: 5173 },
});
