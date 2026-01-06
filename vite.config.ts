import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/raymarinesales/', // <-- THIS IS CRUCIAL for GitHub Pages
  plugins: [react()],
});
