import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react()],
    define: {
      // Polyfill process.env for the app code that uses it
      'process.env.API_KEY': JSON.stringify(env.API_KEY),
      // Fallback to prevent "process is not defined" errors if accessed broadly
      'process.env': {} 
    },
  };
});