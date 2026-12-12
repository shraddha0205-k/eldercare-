import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function saathiLocalApiPlugin() {
  return {
    name: 'saathi-local-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      if (env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY) {
        process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
      }

      server.middlewares.use('/api/saathi', async (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }

        try {
          const chunks = [];
          let totalBytes = 0;
          for await (const chunk of req) {
            totalBytes += chunk.length;
            if (totalBytes > 4 * 1024 * 1024) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Payload too large' }));
              return;
            }
            chunks.push(chunk);
          }

          const rawBody = Buffer.concat(chunks).toString('utf8');
          const { POST } = await server.ssrLoadModule('/api/saathi.js');
          const webReq = new Request('http://localhost/api/saathi', {
            method: 'POST',
            headers: { 'Content-Type': req.headers['content-type'] || 'application/json' },
            body: rawBody,
          });

          const webRes = await POST(webReq);
          res.statusCode = webRes.status;
          webRes.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          res.end(await webRes.text());
        } catch (error) {
          console.error('Local /api/saathi error:', error);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local API handler failed' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: true,
    port: 5173,
  },
  plugins: [
    saathiLocalApiPlugin(),
    tailwindcss(),
    react(),
  ],
});
