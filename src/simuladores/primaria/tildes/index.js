import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Laboratorio de tildes',
  curso: '4.º a 6.º',
  pagina: () => import('./Tildes.vue'),
  texto: 'Busca la sílaba tónica, clasifica la palabra y decide si lleva tilde.',
  dibujo: lamina('#fefce8', d => {
    [
      ['ca', 26, '#fff'],
      ['mión', 78, '#fde047'],
      ['', 0, ''],
    ]
      .slice(0, 2)
      .forEach(([t, x, c], i) => {
        d.caja(i ? 66 : 20, 26, i ? 74 : 42, 40, c, { trazo: '#854d0e', g: 2, r: 4 });
        d.texto(t, i ? 103 : 41, 48, 21);
      });
  }),
};
