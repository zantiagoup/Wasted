import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The React app lives in client/. While developing, Vite sends /api to the Express server.
export default defineConfig({
  root: 'client',
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:3000' }
  }
});
