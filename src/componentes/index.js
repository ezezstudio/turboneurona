/* Piezas que se pueden usar en cualquier simulador sin importarlas. */
import Button from 'primevue/button';
import Datos from './Datos.vue';
import Deslizador from './Deslizador.vue';
import Escena from './Escena.vue';
import Opciones from './Opciones.vue';
import Paso from './Paso.vue';
import Simulador from './Simulador.vue';
import Tablero from './Tablero.vue';

const PIEZAS = { Button, Datos, Deslizador, Escena, Opciones, Paso, Simulador, Tablero };
export const piezas = { install(app) { for (const [nombre, pieza] of Object.entries(PIEZAS)) app.component(nombre, pieza); } };
