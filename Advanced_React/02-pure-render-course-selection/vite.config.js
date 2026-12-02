import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Advanced_React/02-pure-render-course-selection',
  base: './',
});
