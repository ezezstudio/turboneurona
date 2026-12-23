import { createApp } from 'vue';
import { prepara } from './prepara.js';
import { rutas } from './rutas.js';
import App from './App.vue';

const web = prepara(createApp(App)).use(rutas);
/* Hasta que la página está lista se sigue viendo el texto que trae su archivo HTML */
rutas.isReady().then(() => web.mount('#app'));
