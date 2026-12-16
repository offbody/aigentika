import {defineConfig} from 'vite';
import {homeMotion} from './scripts/home-motion.mjs';

export default defineConfig({
  plugins: [homeMotion()],
  cacheDir: '.vite-cache',
  server: {host: '127.0.0.1'}
});
