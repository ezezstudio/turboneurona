import { rect, circ, elipse, camino, linea, serie, gira, segmento } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const PLANTA =
  rect(0, 0, 960, 480, '#e0f2fe') +
  rect(0, 320, 960, 160, '#a16207') +
  segmento(480, 320, 480, 110, '#15803d', 16) +
  [
    [480, 320, 400, 430],
    [480, 320, 560, 440],
    [480, 320, 480, 455],
    [440, 375, 360, 390],
    [522, 378, 600, 392],
  ]
    .map(([a, b, c, d]) => segmento(a, b, c, d, '#fde68a', 8))
    .join('') +
  camino('M480 260C420 200 340 210 310 240C360 290 430 290 480 260Z', '#22c55e', { trazo: '#15803d', g: 3 }) +
  camino('M480 210C540 150 620 160 650 190C600 240 530 240 480 210Z', '#22c55e', { trazo: '#15803d', g: 3 }) +
  serie(8, i => gira(i * 45, 480, 90, elipse(480, 50, 20, 34, '#f472b6', { trazo: '#be185d', g: 2 }))) +
  circ(480, 90, 24, '#facc15') +
  circ(760, 170, 34, '#ef4444') +
  segmento(760, 136, 768, 116, '#78350f', 6) +
  linea(
    [
      [650, 190],
      [730, 150],
      [764, 128],
    ],
    '#15803d',
    6,
  );
const FLOR =
  rect(0, 0, 960, 480, '#fdf2f8') +
  segmento(480, 470, 480, 360, '#15803d', 20) +
  camino('M480 370C380 340 360 290 370 260C420 280 460 320 480 370Z', '#22c55e', { trazo: '#15803d', g: 3 }) +
  camino('M480 370C580 340 600 290 590 260C540 280 500 320 480 370Z', '#22c55e', { trazo: '#15803d', g: 3 }) +
  camino('M480 340C300 330 220 200 250 90C360 100 450 210 480 340Z', '#f9a8d4', { trazo: '#be185d', g: 3 }) +
  camino('M480 340C660 330 740 200 710 90C600 100 510 210 480 340Z', '#f9a8d4', { trazo: '#be185d', g: 3 }) +
  elipse(480, 290, 34, 48, '#86efac', { trazo: '#15803d', g: 3 }) +
  rect(471, 120, 18, 130, '#86efac', { trazo: '#15803d', g: 3 }) +
  elipse(480, 116, 26, 14, '#4ade80', { trazo: '#15803d', g: 3 }) +
  [
    [400, 150],
    [430, 120],
    [530, 120],
    [560, 150],
  ]
    .map(
      ([x, y]) =>
        segmento(480 + (x > 480 ? 26 : -26), 310, x, y, '#a16207', 4) +
        elipse(x, y, 11, 19, '#facc15', { trazo: '#a16207', g: 2 }),
    )
    .join('');

export default {
  titulo: 'Las partes de una planta',
  curso: '1.º a 3.º',
  texto: 'Busca la raíz, el tallo, las hojas y las partes de la flor.',
  cursos: {
    1: ['Las plantas tienen raíz, tallo y hojas. Muchas tienen también flores y frutos.'],
    2: [
      'La raíz sujeta la planta y toma agua del suelo. El tallo la lleva hacia arriba. Las hojas fabrican el alimento con la luz del Sol.',
    ],
    3: [
      'La flor sirve para reproducirse. El polen de los estambres llega al pistilo y allí se forman las semillas, dentro del fruto.',
      'Hay plantas sin flores, como los helechos y los musgos.',
    ],
    mas3: [
      [
        'Hierbas, arbustos y árboles',
        'Un árbol tiene un tallo duro, el tronco, que se divide lejos del suelo. Un arbusto se divide desde abajo. Una hierba tiene el tallo blando.',
      ],
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    d.caja(0, 66, 160, 24, '#a16207');
    d.linea(
      [
        [80, 66],
        [80, 32],
      ],
      '#15803d',
      5,
    );
    d.traza('M80 58C66 44 52 46 46 52C56 62 70 64 80 58Z', '#22c55e');
    d.traza('M80 52C94 38 108 40 114 46C104 56 90 58 80 52Z', '#22c55e');
    for (let i = 0; i < 7; i++) d.circulo(80 + 11 * Math.sin(i * 0.9), 24 - 11 * Math.cos(i * 0.9), 6, '#f472b6');
    d.circulo(80, 24, 6, '#facc15');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'La planta',
        tipo: 'senala',
        dibujo: PLANTA,
        ayuda: [
          ['Raíz', 'bajo la tierra'],
          ['Tallo', 'sostiene la planta'],
          ['Hoja', 'verde y plana'],
          ['Fruto', 'guarda las semillas'],
        ],
        puntos: [
          ['Raíz', 560, 440, 'sujeta la planta y toma agua.'],
          ['Tallo', 480, 170, 'sostiene la planta y lleva el agua.'],
          ['Hoja', 370, 245, 'fabrica el alimento con la luz.'],
          ['Flor', 480, 90, 'con ella se reproduce.'],
          ['Fruto', 760, 170, 'dentro están las semillas.'],
        ],
        mision: [
          'Encuentra las cinco partes de la planta.',
          'La raíz no se ve desde fuera: está bajo la tierra.',
          'Cada parte tiene un trabajo.',
        ],
      },
      {
        nombre: 'Para qué sirve',
        tipo: 'clasifica',
        cajas: [
          ['r', 'Raíz'],
          ['t', 'Tallo'],
          ['h', 'Hojas'],
          ['f', 'Flor'],
        ],
        mision: [
          'Une cada trabajo con su parte de la planta.',
          'Piensa en dónde está cada parte.',
          'Si falta una parte, la planta no puede vivir igual.',
        ],
        cosas: [
          ['Tomar agua del suelo', 'r', 'está en contacto con la tierra.'],
          ['Sujetar la planta a la tierra', 'r', 'se agarra como un ancla.'],
          ['Mantenerla derecha', 't', 'es como una columna.'],
          ['Fabricar alimento con luz', 'h', 'se llama fotosíntesis.'],
          ['Llevar el agua hacia arriba', 't', 'tiene tubitos por dentro.'],
          ['Atraer a las abejas', 'f', 'con su color y su olor.'],
          ['Formar las semillas', 'f', 'las semillas nacen de la flor.'],
        ],
      },
      {
        nombre: 'La flor por dentro',
        tipo: 'senala',
        dibujo: FLOR,
        ayuda: [
          ['Pétalos', 'hojas de colores'],
          ['Sépalos', 'hojitas verdes de abajo'],
          ['Estambres', 'llevan el polen'],
          ['Pistilo', 'en el centro'],
        ],
        puntos: [
          ['Pétalo', 300, 170, 'atrae a los insectos.'],
          ['Sépalo', 395, 300, 'protege la flor cuando es un capullo.'],
          ['Estambre', 560, 150, 'fabrica el polen.'],
          ['Pistilo', 480, 200, 'recibe el polen.'],
          ['Ovario', 480, 292, 'es la parte ancha del pistilo; se convierte en fruto.'],
        ],
        mision: [
          'Encuentra las partes de la flor.',
          'Los estambres tienen una bolita amarilla en la punta.',
          'Del ovario sale el fruto: una cereza fue antes una flor.',
        ],
      },
    ],
  },
};
