import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  cacheDir: '../../node_modules/.vite/Practical_TypeScript/08-validate-unknown-courses',
  base: './',
});
