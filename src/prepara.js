/* Lo que necesita cualquier página de Vue de este proyecto: la letra, los estilos, el tema y las piezas comunes. */
import PrimeVue from 'primevue/config';
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-700.css';
import '@fontsource-variable/baloo-2/wght.css';
import '@fontsource-variable/figtree/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/archivo/wdth.css';
import 'primeicons/primeicons.css';
import './estilo.css';
import './niveles.css';
import { tema } from './tema.js';
import { piezas } from './componentes/index.js';

export const prepara = web =>
  web.use(PrimeVue, { theme: { preset: tema, options: { darkModeSelector: false } } }).use(piezas);
