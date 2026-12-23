/* Piezas que se pueden usar en cualquier simulador sin importarlas. */
import Button from 'primevue/button';
import Clasifica from './Clasifica.vue';
import Climograma from './Climograma.vue';
import Datos from './Datos.vue';
import Deslizador from './Deslizador.vue';
import Escena from './Escena.vue';
import Opciones from './Opciones.vue';
import Paso from './Paso.vue';
import Respuesta from './Respuesta.vue';
import Simulador from './Simulador.vue';
import Tablero from './Tablero.vue';

const PIEZAS = {
  Button,
  Clasifica,
  Climograma,
  Datos,
  Deslizador,
  Escena,
  Opciones,
  Paso,
  Respuesta,
  Simulador,
  Tablero,
};
export const piezas = {
  install(app) {
    for (const [nombre, pieza] of Object.entries(PIEZAS)) app.component(nombre, pieza);
  },
};
