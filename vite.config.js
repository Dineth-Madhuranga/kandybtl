import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Local dev only: serve the Vercel functions in /api from the Vite dev server,
// so the contact form works with `npm run dev`. On Vercel they deploy as serverless functions.
const vercelApiInDev = () => ({
  name: 'vercel-api-in-dev',
  apply: 'serve',
  configureServer(server) {
    // Make .env values (SMTP_*, CONTACT_*) visible to the functions, like Vercel does.
    // Real shell variables win; .env edits apply when Vite restarts (it does so automatically on .env change).
    globalThis.__shellEnvKeys ??= new Set(Object.keys(process.env));
    for (const [k, v] of Object.entries(loadEnv(server.config.mode, server.config.root, ''))) {
      if (!globalThis.__shellEnvKeys.has(k)) process.env[k] = v;
    }
    server.middlewares.use('/api', async (req, res, next) => {
      const name = req.url.split('?')[0].replace(/^\/+|\/+$/g, '');
      if (!/^[\w-]+$/.test(name)) return next();
      try {
        const mod = await server.ssrLoadModule(`/api/${name}.js`);
        await mod.default(req, res);
      } catch (err) {
        if (err?.code === 'ERR_LOAD_URL' || /Failed to load url/.test(err?.message)) return next();
        console.error(err);
        res.statusCode = 500;
        res.end('Internal Server Error');
      }
    });
  },
});

export default defineConfig({
  plugins: [react(), vercelApiInDev()],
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
