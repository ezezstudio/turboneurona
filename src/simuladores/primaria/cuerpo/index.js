import { TINTA, ROJO, rect, circ, elipse, camino, linea } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const F = '#fcd9bd',
  B = '#c2855a';
const FUERA =
  rect(0, 0, 960, 480, '#eff6ff') +
  circ(480, 62, 44, F, { trazo: B }) +
  rect(466, 100, 28, 28, F) +
  camino('M410 128H550L540 290H420Z', '#0ea5e9') +
  linea(
    [
      [414, 142],
      [350, 220],
      [300, 290],
    ],
    F,
    26,
  ) +
  linea(
    [
      [546, 142],
      [610, 220],
      [660, 290],
    ],
    F,
    26,
  ) +
  circ(296, 298, 18, F) +
  circ(664, 298, 18, F) +
  rect(420, 288, 120, 40, '#1d4ed8') +
  linea(
    [
      [448, 326],
      [440, 380],
      [436, 440],
    ],
    F,
    30,
  ) +
  linea(
    [
      [512, 326],
      [520, 380],
      [524, 440],
    ],
    F,
    30,
  ) +
  elipse(424, 456, 30, 12, '#475569') +
  elipse(536, 456, 30, 12, '#475569') +
  circ(464, 56, 5, TINTA) +
  circ(496, 56, 5, TINTA) +
  camino('M464 78Q480 90 496 78', 'none', { trazo: TINTA, g: 4 }) +
  camino('M436 50Q440 14 480 14Q520 14 524 50Q500 30 480 32Q458 30 436 50Z', '#78350f');
const DENTRO =
  rect(0, 0, 960, 480, '#eff6ff') +
  camino(
    'M480 16C410 16 410 110 450 116V134C370 140 330 150 326 210V470H634V210C630 150 590 140 510 134V116C550 110 550 16 480 16Z',
    F,
    { trazo: B },
  ) +
  elipse(480, 54, 38, 28, '#f9a8d4', { trazo: '#be185d' }) +
  rect(474, 100, 12, 110, '#fecaca', { trazo: ROJO, g: 2 }) +
  elipse(425, 230, 40, 66, '#fda4af', { trazo: '#be123c' }) +
  elipse(535, 230, 40, 66, '#fda4af', { trazo: '#be123c' }) +
  camino('M500 230C470 200 456 250 500 284C540 250 530 205 500 230Z', ROJO) +
  camino('M400 318C400 296 470 296 500 312C480 346 420 350 400 318Z', '#92400e') +
  camino('M506 312C560 300 566 350 530 366C510 366 506 340 506 312Z', '#fdba74', { trazo: '#c2410c' }) +
  camino('M420 390H540V440H430V415H520', 'none', { trazo: '#ea580c', g: 16 });

export default {
  titulo: 'Mi cuerpo por fuera y por dentro',
  curso: '1.º a 3.º',
  texto: 'Encuentra las partes del cuerpo y los órganos más importantes.',
  cursos: {
    1: [
      'Tu cuerpo tiene cabeza, tronco y extremidades: los brazos y las piernas.',
      'Las articulaciones, como el codo y la rodilla, sirven para doblarte.',
    ],
    2: [
      'Dentro del cuerpo están los órganos. El corazón mueve la sangre, los pulmones toman aire y el estómago deshace la comida.',
      'Los huesos protegen algunos órganos: el cráneo guarda el cerebro.',
    ],
    3: [
      'Los órganos trabajan en equipo y forman aparatos: el digestivo, el respiratorio, el circulatorio…',
      'El cerebro recibe lo que notan los sentidos y manda moverse a los músculos.',
    ],
    mas3: [['Cuídalos', 'Dormir, moverte, beber agua y comer variado ayuda a todos los órganos a la vez.']],
  },
  dibujo: lamina('#eff6ff', d => {
    d.circulo(80, 20, 11, '#fcd9bd');
    d.caja(66, 33, 28, 32, '#0ea5e9', { r: 3 });
    d.linea(
      [
        [67, 37],
        [48, 58],
      ],
      '#fcd9bd',
      7,
    );
    d.linea(
      [
        [93, 37],
        [112, 58],
      ],
      '#fcd9bd',
      7,
    );
    d.linea(
      [
        [73, 65],
        [71, 86],
      ],
      '#1d4ed8',
      9,
    );
    d.linea(
      [
        [87, 65],
        [89, 86],
      ],
      '#1d4ed8',
      9,
    );
    d.traza('M84 45c-4-6-11 0-4 8c8-4 9-12 4-8z', '#dc2626');
  }),
  taller: {
    pestana: 'Pistas',
    retos: [
      {
        nombre: 'Por fuera',
        tipo: 'senala',
        dibujo: FUERA,
        puntos: [
          ['Cabeza', 480, 62, 'dentro está el cerebro.'],
          ['Tronco', 480, 210, 'une todo el cuerpo.'],
          ['Codo', 350, 220, 'dobla el brazo.'],
          ['Mano', 664, 298, 'con ella coges las cosas.'],
          ['Rodilla', 520, 380, 'dobla la pierna.'],
          ['Pie', 424, 456, 'aguanta tu peso.'],
        ],
        ayuda: [
          ['Codo', 'en medio del brazo'],
          ['Rodilla', 'en medio de la pierna'],
        ],
        mision: [
          'Encuentra las seis partes del cuerpo.',
          'Búscalas también en tu cuerpo y muévelas.',
          'Codos y rodillas son articulaciones: por ahí te doblas.',
        ],
      },
      {
        nombre: 'Por dentro',
        tipo: 'senala',
        dibujo: DENTRO,
        ayuda: [
          ['Cerebro', 'en la cabeza'],
          ['Pulmones', 'a los dos lados del pecho'],
          ['Corazón', 'entre los pulmones'],
          ['Hígado', 'el grande y marrón'],
          ['Estómago', 'al lado del hígado'],
        ],
        puntos: [
          ['Cerebro', 480, 54, 'piensa, recuerda y da órdenes.'],
          ['Pulmón', 420, 225, 'toma el aire.'],
          ['Corazón', 500, 250, 'mueve la sangre sin parar.'],
          ['Hígado', 440, 322, 'limpia la sangre y ayuda a digerir.'],
          ['Estómago', 538, 338, 'deshace la comida.'],
          ['Intestino', 480, 415, 'pasa el alimento a la sangre.'],
        ],
        mision: [
          'Encuentra los seis órganos.',
          'Mira las pistas de la primera pestaña.',
          'Casi todos los órganos están en el tronco.',
        ],
      },
      {
        nombre: '¿Quién hace qué?',
        tipo: 'clasifica',
        cajas: [
          ['res', 'Respirar'],
          ['dig', 'Digerir'],
          ['mov', 'Moverse'],
        ],
        mision: [
          'Reparte los órganos según su trabajo.',
          'Piensa por dónde pasa el aire y por dónde pasa la comida.',
          'Un aparato es un equipo de órganos.',
        ],
        cosas: [
          ['Pulmones', 'res', 'se llenan de aire.'],
          ['Estómago', 'dig', 'mezcla la comida con jugos.'],
          ['Huesos', 'mov', 'sostienen el cuerpo.'],
          ['Intestino', 'dig', 'pasa el alimento a la sangre.'],
          ['Músculos', 'mov', 'tiran de los huesos.'],
          ['Nariz', 'res', 'por ahí entra el aire.'],
          ['Dientes', 'dig', 'trituran la comida.'],
          ['Articulaciones', 'mov', 'dejan doblarse.'],
        ],
      },
    ],
  },
};
