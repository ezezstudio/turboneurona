/* Lo que necesita cualquier página de Vue de este proyecto: la letra, los estilos, el tema y las piezas comunes. */
import PrimeVue from 'primevue/config';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import 'primeicons/primeicons.css';
import './estilo.css';
import { tema } from './tema.js';
import { piezas } from './componentes/index.js';

export const prepara = web =>
  web.use(PrimeVue, { theme: { preset: tema, options: { darkModeSelector: false } } }).use(piezas);
