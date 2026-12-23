import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La coma que lo cambia todo',
  curso: '5.º y 6.º',
  pagina: () => import('./Coma.vue'),
  texto: 'Pon y quita comas, y mira cómo cambia el sentido de la frase.',
  dibujo: lamina('#fef2f2', d => {
    d.texto('No', 32, 44, 22);
    d.texto(',', 51, 46, 40, '#dc2626');
    d.texto('espere', 104, 44, 22);
    d.linea(
      [
        [16, 66],
        [144, 66],
      ],
      '#fca5a5',
      2,
    );
  }),
};
