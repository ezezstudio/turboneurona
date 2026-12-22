import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

/* Los navegadores no cargan módulos desde file://. Con un único script clásico,
   dist/index.html también se puede abrir con doble clic. */
const scriptClasico = {
  name: 'script-clasico',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: html => html
    .replace(/<!-- solo-fuente -->[^]*<!-- \/solo-fuente -->\n/, '')
    .replace(/<script type="module" crossorigin/g, '<script defer')
    .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
};

export default defineConfig({
  base: './',
  plugins: [vue(), scriptClasico],
  build: {
    modulePreload: false,
    chunkSizeWarningLimit: 1000,
    rollupOptions: { output: { format: 'iife' } },
  },
});
