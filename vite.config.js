import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Caminhos relativos: funciona localmente e no GitHub Pages (sem depender do nome do repo)
  base: './',
  plugins: [react()],
});
