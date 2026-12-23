import { AZUL, circ, rect } from '../../../src/motor/trazos.js';

export default {
  nombre: 'El sistema solar',
  tipo: 'senala',
  mision: ['Señala los planetas.', 'Fíjate en el orden.', 'Mercurio es el más cercano al Sol.'],
  alto: 300,
  dibujo:
    rect(0, 0, 960, 300, '#0f172a') +
    circ(0, 150, 90, '#fbbf24') +
    circ(330, 150, 16, '#94a3b8') +
    circ(620, 150, 30, AZUL),
  /* [nombre, x, y, por qué] */
  puntos: [
    ['Mercurio', 330, 210, 'Es el primero.'],
    ['Tierra', 620, 220, 'Es el tercero.'],
  ],
};
