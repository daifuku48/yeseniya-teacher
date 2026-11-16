import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** Fail fast: без адреса бекенда production-лендинг отправлял бы заявки в никуда. */
const requireApiUrlOnBuild = (): Plugin => ({
  name: 'require-api-url-on-build',
  config: (_config, { command, mode }) => {
    if (command === 'build' && !loadEnv(mode, process.cwd(), 'VITE_').VITE_API_URL) {
      throw new Error('VITE_API_URL is required for production build (see .env.example)');
    }
  },
});

export default defineConfig({
  plugins: [react(), requireApiUrlOnBuild()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
