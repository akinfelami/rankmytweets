import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // server.py serves the frontend from ./build
    outDir: 'build',
  },
  server: {
    port: 3000,
    // Forward API calls (/<username>) to the Flask backend, like the old CRA "proxy" setting
    proxy: {
      '^/\\w+$': 'http://localhost:5000',
    },
  },
});
