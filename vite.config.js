import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { moduloDeFichas } from './herramientas/fichas.mjs';
import sitio from './sitio.config.js';
import { licencias, paginasEstaticas } from './herramientas/estaticas.mjs';

/* El título mientras carga la página */
const nombre = {
  name: 'nombre',
  transformIndexHtml: { order: 'pre', handler: html => html.replace('%NOMBRE%', sitio.nombre) },
};

/* Quita de la web compilada lo que solo hace falta en el index.html del código fuente */
const limpiaHtml = {
  name: 'limpia-html',
  apply: 'build',
  transformIndexHtml: html => html.replace(/<!-- solo-fuente -->[^]*<!-- \/solo-fuente -->\s*/, ''),
};

/* Los navegadores no cargan módulos desde file://. Con un único script clásico, la web se abre con doble clic. */
const scriptClasico = {
  name: 'script-clasico',
  apply: 'build',
  enforce: 'post',
  transformIndexHtml: html =>
    html
      .replace(/<script type="module" crossorigin/g, '<script defer')
      .replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
};

/* Hay dos versiones de la web:
     npm run build        dist/        para publicar: un HTML por página, y cada una descarga solo lo suyo
     npm run build:local  dist-local/  para usar sin servidor: todo en un archivo, que se abre con doble clic */
export default defineConfig(({ mode }) => {
  const local = mode === 'sin-servidor';
  return {
    base: './',
    plugins: [vue(), moduloDeFichas(), nombre, limpiaHtml, licencias(), local ? scriptClasico : paginasEstaticas()],
    /* Páginas que se abren al trabajar */
    optimizeDeps: { entries: ['index.html', 'docs/ejemplos/galeria.html'] },
    build: {
      outDir: local ? 'dist-local' : 'dist',
      modulePreload: false,
      /* Los estilos, en su archivo: así el texto de cada página ya se ve bien antes de que cargue el código */
      cssCodeSplit: false,
      chunkSizeWarningLimit: local ? 4000 : 600,
      rolldownOptions: { output: local ? { format: 'iife', codeSplitting: false } : {} },
    },
  };
});
