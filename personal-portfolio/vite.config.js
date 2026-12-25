import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Keep images as files so they never bloat the JavaScript bundle.
  build: { assetsInlineLimit: 0 },
});
