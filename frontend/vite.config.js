import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Stable vendor chunks: cached across deploys when only site code changes
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|@remix-run)[\\/]/.test(id)) return 'react';
          if (/node_modules[\\/](gsap|motion|framer-motion|motion-dom|motion-utils|lenis)[\\/]/.test(id)) return 'animation';
          return 'vendor';
        },
      },
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
