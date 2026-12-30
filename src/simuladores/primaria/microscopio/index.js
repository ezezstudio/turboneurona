import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Microscopio y células',
  curso: '5.º y 6.º',
  pagina: () => import('./Microscopio.vue'),
  texto: 'Enfoca, amplía y compara células de animales y de plantas.',
  simulador: true,
  dibujo: lamina('#1e293b', d => {
    const c = d.ctx;
    c.save();
    c.beginPath();
    c.arc(80, 45, 40, 0, 7);
    c.clip();
    d.caja(38, 0, 90, 90, '#f3f7e6');
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const x = 26 + i * 32 + (j % 2) * 14,
          y = 2 + j * 22;
        d.caja(x, y, 30, 20, '#d6e9b4', { trazo: '#5f8a3a', g: 2.2 });
        d.circulo(x + 9, y + 10, 4, '#7c4fa3');
        for (const q of [17, 23]) d.circulo(x + q, y + 7 + (q % 3) * 2, 2.2, '#3f9142');
      }
    c.restore();
    d.circulo(80, 45, 40, null, { trazo: '#64748b', g: 3 });
  }),
};
