import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Mezclas y separación',
  curso: '5.º y 6.º',
  pagina: () => import('./Mezclas.vue'),
  texto: 'Filtra, decanta, evapora o usa un imán para separar una mezcla.',
  simulador: true,
  dibujo: lamina('#eef3f8', d => {
    d.traza('M46 12H114L88 44V56H72V44z', '#fff', '#64748b', 2);
    d.traza('M56 20H104L84 44H76z', '#d8b36a');
    d.traza('M80 60q-3 5 0 6q3 -1 0 -6z', '#2f8fd8', '#2f8fd8', 1);
    d.traza('M58 64V84H102V64', '#fff', '#64748b', 2);
    d.caja(60, 74, 40, 9, '#7fbfe8');
  }),
};
