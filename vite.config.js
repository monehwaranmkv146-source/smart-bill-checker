import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { handler } from './netlify/functions/read-bill.js';

// Lets "npm run dev" serve the same endpoint as the Netlify redirect.
const localApi = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/read-bill', async (req, res) => {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      const result = await handler({
        httpMethod: req.method,
        body: raw,
      });
      res.statusCode = result.statusCode;
      res.setHeader('Content-Type', result.headers?.['Content-Type'] || 'application/json');
      res.end(result.body);
    });
  },
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'GROQ_');
  for (const k in env) process.env[k] ??= env[k];
  return { plugins: [react(), localApi] };
});
