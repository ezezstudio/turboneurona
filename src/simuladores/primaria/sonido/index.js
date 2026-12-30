import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El sonido',
  curso: '5.º y 6.º',
  pagina: () => import('./Sonido.vue'),
  texto: 'Cambia el tono y el volumen, escucha y mira la onda.',
  simulador: true,
  dibujo: lamina('#eaf2fb', d => {
    d.traza('M12 36h14l18 -16v50l-18 -16h-14z', '#334155');
    const p = [];
    for (let x = 54; x <= 156; x++) p.push([x, 45 - 24 * Math.sin((x - 54) / 7.2) * (1 - (x - 54) / 160)]);
    d.linea(p, '#0369a1', 3.5);
  }),
};
