import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Detective de textos',
  curso: '5.º y 6.º',
  pagina: () => import('./Detective.vue'),
  texto: 'Busca pistas en un texto y descubre si es noticia, cuento, receta…',
  dibujo: lamina('#f5f3ff', d => {
    d.caja(22, 10, 72, 74, '#fff', { trazo: '#475569', g: 2 });
    for (let i = 0; i < 6; i++)
      d.linea(
        [
          [32, 24 + i * 10],
          [i % 3 === 2 ? 66 : 84, 24 + i * 10],
        ],
        '#94a3b8',
        3,
      );
    d.linea(
      [
        [122, 62],
        [142, 82],
      ],
      '#334155',
      8,
    );
    d.circulo(106, 46, 24, 'rgba(253,224,71,.55)', { trazo: '#334155', g: 5 });
  }),
};
