import { portada as dibujo } from './escena.js';

export default {
  titulo: 'Equilibrio de un ecosistema',
  curso: '5.º y 6.º',
  pagina: () => import('./Ecosistema.vue'),
  dibujo,
  texto: 'Añade o quita conejos y zorros, y observa qué les pasa a los demás.',
  simulador: true,
};
