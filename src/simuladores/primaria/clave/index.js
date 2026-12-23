import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Clave de clasificación',
  curso: '5.º y 6.º',
  pagina: () => import('./Clave.vue'),
  texto: 'Responde preguntas de sí o no hasta descubrir a qué grupo pertenece un animal.',
  dibujo: lamina('#f3efe3', d => {
    d.linea(
      [
        [80, 20],
        [42, 48],
        [22, 74],
      ],
      '#64748b',
      2,
    );
    d.linea(
      [
        [42, 48],
        [62, 74],
      ],
      '#64748b',
      2,
    );
    d.linea(
      [
        [80, 20],
        [118, 48],
        [98, 74],
      ],
      '#64748b',
      2,
    );
    d.linea(
      [
        [118, 48],
        [138, 74],
      ],
      '#64748b',
      2,
    );
    d.caja(62, 10, 36, 18, '#0369a1', { r: 3 });
    d.texto('¿…?', 80, 19, 9, '#fff');
    d.caja(26, 40, 32, 16, '#0f766e', { r: 3 });
    d.texto('sí', 42, 48, 9, '#fff');
    d.caja(102, 40, 32, 16, '#b45309', { r: 3 });
    d.texto('no', 118, 48, 9, '#fff');
    for (const [x, k] of [
      [22, '#15803d'],
      [62, '#7c3aed'],
      [98, '#dc2626'],
      [138, '#ca8a04'],
    ])
      d.circulo(x, 76, 7, k);
  }),
};
