import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite settings: use the React plugin and run the dev server on port 5173
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
