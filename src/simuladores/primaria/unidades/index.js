import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Conversor de unidades',
  curso: '4.º y 5.º',
  pagina: () => import('./Unidades.vue'),
  texto: 'Sube y baja la escalera de metros, gramos y litros.',
  dibujo: lamina('#fdf6e3', d => {
    ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'].forEach((t, i) => {
      d.caja(10 + i * 20, 14 + i * 10, 20, 90, i === 3 ? '#d97706' : '#f4c979', { trazo: '#8a5a12', g: 1 });
      d.texto(t, 20 + i * 20, 22 + i * 10, 9, i === 3 ? '#fff' : '#5b3a08');
    });
  }),
};
