import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Keep images as files so they never bloat the JavaScript bundle.
    assetsInlineLimit: 0,
    // Libraries change less often than the site, so they are cached on their own.
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: 'vendor', test: /node_modules.*\.m?js$/ }] } },
    },
  },
});
