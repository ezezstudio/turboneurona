import { createApp } from 'vue';
import PrimeVue from 'primevue/config';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import 'primeicons/primeicons.css';
import './estilo.css';
import { tema } from './tema.js';
import { rutas } from './rutas.js';
import { piezas } from './componentes/index.js';
import App from './App.vue';

createApp(App)
  .use(rutas)
  .use(PrimeVue, { theme: { preset: tema, options: { darkModeSelector: false } } })
  .use(piezas)
  .mount('#app');
