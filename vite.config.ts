import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { parseConfig } from './src/app/config';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** Fail fast: без канала доставки production-лендинг отправлял бы заявки в никуда. */
const requireLeadChannelOnBuild = (): Plugin => ({
  name: 'require-lead-channel-on-build',
  config: (_config, { command, mode }) => {
    if (command !== 'build') return;
    const { apiUrl, telegram } = parseConfig(loadEnv(mode, process.cwd(), 'VITE_'));
    if (!apiUrl && !telegram) {
      throw new Error(
        'VITE_API_URL or VITE_TELEGRAM_BOT_TOKEN + VITE_TELEGRAM_CHAT_ID is required for production build (see .env.example)',
      );
    }
  },
});

export default defineConfig({
  plugins: [react(), requireLeadChannelOnBuild()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});
