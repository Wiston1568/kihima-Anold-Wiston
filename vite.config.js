import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/kihima-Anold-Wiston/',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        services: 'Services.html',
        contact: 'contact.html',
        console: 'console/index.html',
      },
    },
  },
});