import { lamina } from '../../../motor/dibujo.js';
import {
  AZUL,
  GRIS,
  TINTA,
  camino,
  circ,
  elipse,
  flecha,
  linea,
  rect,
  segmento,
  serie,
  texto,
} from '../../../motor/trazos.js';

/* Dibujos alrededor del punto (0, 0), en un hueco de unos 170 de lado */
const ojo = (x, y, r = 5) => circ(x, y, r, TINTA);
const rama = segmento(-80, 52, 80, 40, '#92400e', 10);
const patas = (xs, y, largo, color) => xs.map(x => segmento(x, y, x, y + largo, color, 9)).join('');
const gallina = (k, color, cresta) =>
  `<g transform="scale(${k})">` +
  patas([-12, 14], 40, 30, '#d97706') +
  elipse(0, 14, 50, 36, color) +
  camino('M-44 6L-82 -22L-50 34Z', color) +
  circ(40, -24, 22, color) +
  camino('M58 -26L80 -18L58 -12Z', '#f59e0b') +
  (cresta ? circ(32, -48, 9, '#dc2626') + circ(44, -50, 9, '#dc2626') : '') +
  ojo(45, -28, 4) +
  '</g>';
const perro = k =>
  `<g transform="scale(${k})">` +
  patas([-46, -28, 26, 44], 24, 36, '#b45309') +
  rect(-58, -14, 112, 48, '#b45309', { r: 22 }) +
  camino('M-54 -4Q-84 -20 -78 -44', 'none', { trazo: '#b45309', g: 10 }) +
  circ(56, -30, 27, '#b45309') +
  elipse(78, -22, 17, 12, '#fcd9b6') +
  circ(92, -26, 6, TINTA) +
  elipse(38, -28, 9, 22, '#78350f') +
  ojo(60, -38, 4.5) +
  '</g>';
const rana = cola =>
  (cola ? camino('M-40 26Q-84 34 -92 10', 'none', { trazo: '#4d7c0f', g: 12 }) : '') +
  elipse(-34, 30, 26, 18, '#4d7c0f') +
  elipse(0, 14, 46, 32, '#65a30d') +
  circ(24, -18, 13, '#65a30d') +
  circ(46, -8, 13, '#65a30d') +
  ojo(26, -20) +
  ojo(48, -10) +
  segmento(28, 36, 40, 52, '#4d7c0f', 9) +
  segmento(-44, 44, -14, 52, '#4d7c0f', 9);
const charca = rect(-88, -20, 176, 88, '#bae6fd', { r: 20 });
const VIDAS = {
  m: {
    nombre: 'Mariposa',
    nace: 'De un huevo',
    cambia: 'Muchísimo',
    pasos: [
      [
        'Huevo',
        'La mariposa pone huevos muy pequeños en una hoja.',
        camino('M-80 30Q0 -50 80 20Q0 70 -80 30Z', '#4ade80') +
          serie(4, i => circ(-24 + i * 16, 10 - (i % 2) * 12, 7, '#fef9c3', { trazo: '#a16207', g: 2 })),
      ],
      [
        'Oruga',
        'Del huevo sale una oruga. Come hojas y crece sin parar.',
        rama +
          serie(6, i => circ(-50 + i * 19, 20 - (i % 2) * 8, 15, i === 5 ? '#facc15' : '#65a30d')) +
          ojo(48, 10, 4),
      ],
      [
        'Crisálida',
        'Se queda quieta dentro de una funda. Por dentro está cambiando del todo.',
        segmento(-80, -52, 80, -60, '#92400e', 10) +
          segmento(0, -55, 0, -38, GRIS, 3) +
          camino('M0 -40Q34 -10 14 44Q0 64 -14 44Q-34 -10 0 -40Z', '#84cc16', { trazo: '#4d7c0f' }),
      ],
      [
        'Mariposa',
        'Sale con alas. Ya puede volar, beber néctar y poner huevos.',
        elipse(-36, -18, 36, 30, '#f97316', { trazo: TINTA }) +
          elipse(36, -18, 36, 30, '#f97316', { trazo: TINTA }) +
          elipse(-26, 28, 24, 22, '#fdba74', { trazo: TINTA }) +
          elipse(26, 28, 24, 22, '#fdba74', { trazo: TINTA }) +
          elipse(0, 4, 7, 40, TINTA),
      ],
    ],
  },
  r: {
    nombre: 'Rana',
    nace: 'De un huevo, en el agua',
    cambia: 'Mucho',
    pasos: [
      [
        'Huevos',
        'La rana pone muchos huevos juntos en el agua. Parecen gelatina.',
        charca +
          serie(
            9,
            i =>
              circ(-40 + (i % 5) * 20 + (i > 4 ? 10 : 0), i > 4 ? 32 : 12, 11, '#fff', { op: 0.9 }) +
              circ(-40 + (i % 5) * 20 + (i > 4 ? 10 : 0), i > 4 ? 32 : 12, 4, TINTA),
          ),
      ],
      [
        'Renacuajo',
        'Nace un renacuajo. Tiene cola, no tiene patas y respira en el agua, como un pez.',
        charca +
          elipse(16, 22, 28, 20, '#44403c') +
          camino('M-8 22Q-40 4 -66 24', 'none', { trazo: '#44403c', g: 11 }) +
          ojo(30, 17, 4).replace(TINTA, '#fff'),
      ],
      [
        'Le salen patas',
        'Primero le salen las patas de atrás y luego las de delante. La cola se hace corta.',
        charca + `<g transform="scale(.75) translate(8 16)">${rana(true)}</g>`,
      ],
      [
        'Rana',
        'Ya no tiene cola. Respira aire, salta y vive entre el agua y la tierra.',
        elipse(0, 54, 84, 14, '#86efac') + rana(false),
      ],
    ],
  },
  g: {
    nombre: 'Gallina',
    nace: 'De un huevo con cáscara',
    cambia: 'Poco: se parece desde el principio',
    pasos: [
      [
        'Huevo',
        'La gallina pone el huevo y se sienta encima para darle calor. Tarda tres semanas en abrirse.',
        elipse(0, 52, 70, 14, '#d6a75c') + elipse(0, 8, 34, 44, '#fef3c7', { trazo: '#b45309' }),
      ],
      ['Pollito', 'El pollito rompe la cáscara con el pico. Tiene plumón amarillo.', gallina(0.55, '#facc15', false)],
      ['Pollo joven', 'Le salen plumas de verdad y empieza a crecerle la cresta.', gallina(0.75, '#fdba74', false)],
      ['Gallina', 'Es adulta. Ya puede poner huevos.', gallina(1, '#c2410c', true)],
    ],
  },
  p: {
    nombre: 'Perra',
    nace: 'De la barriga de su madre',
    cambia: 'Poco: solo crece',
    pasos: [
      [
        'En la barriga',
        'El cachorro crece dentro de su madre durante unos dos meses.',
        perro(0.95) + circ(-4, 10, 17, '#fcd9b6', { trazo: '#78350f' }) + circ(-2, 10, 8, '#b45309'),
      ],
      ['Recién nacido', 'Nace con los ojos cerrados. Solo toma leche de su madre.', perro(0.42)],
      ['Cachorro', 'Abre los ojos, juega y empieza a comer otras cosas.', perro(0.68)],
      ['Adulta', 'Ha crecido del todo. Ya puede tener cachorros.', perro(1)],
    ],
  },
};
const SITIO = [
  [480, 105],
  [770, 240],
  [480, 375],
  [190, 240],
];

export default {
  titulo: 'De bebé a adulto',
  curso: '1.º a 3.º',
  texto: 'Mira cómo nacen y cómo cambian una mariposa, una rana, una gallina y una perra.',
  cursos: {
    1: [
      'Los animales nacen, crecen, tienen crías y mueren. A eso lo llamamos ciclo de la vida.',
      'Unos nacen de un huevo, como los pollitos. Otros salen de la barriga de su madre, como los perros.',
    ],
    2: [
      'Los que nacen de un huevo se llaman ovíparos: las aves, los peces, los insectos y casi todos los reptiles. Los que nacen de su madre se llaman vivíparos: casi todos los mamíferos, y tú también.',
    ],
    3: [
      'Algunos animales cambian tanto al crecer que parecen otro animal. Ese cambio se llama metamorfosis. Le pasa a la mariposa y a la rana.',
      'El ciclo no termina en el adulto: pone huevos o tiene crías, y todo vuelve a empezar.',
    ],
    mas3: [
      [
        'Excepciones',
        'El ornitorrinco es un mamífero y pone huevos. Algunas serpientes y tiburones tienen crías ya formadas.',
      ],
    ],
  },
  dibujo: lamina('#dcfce7', d => {
    d.traza('M6 62Q34 36 60 58Q34 80 6 62Z', '#4ade80');
    for (let i = 0; i < 4; i++) d.circulo(22 + i * 10, 56 - (i % 2) * 6, 6.5, i === 3 ? '#facc15' : '#65a30d');
    d.segmento(66, 45, 84, 45, '#15803d', 4);
    d.figura(
      [
        [92, 45],
        [82, 38],
        [82, 52],
      ],
      '#15803d',
    );
    for (const s of [-1, 1]) {
      d.circulo(122 + s * 13, 36, 13, '#f97316', { trazo: TINTA, g: 2 });
      d.circulo(122 + s * 10, 57, 9, '#fdba74', { trazo: TINTA, g: 2 });
    }
    d.caja(120, 28, 4, 38, TINTA, { r: 2 });
  }),
  lab: {
    pestana: 'Su vida',
    inicio: { a: 'g', e: 0, vueltas: 0 },
    titular: { id: 'a', nombre: 'Animal', opciones: Object.entries(VIDAS).map(([k, v]) => [k, v.nombre]) },
    muestra: { a: 'm', e: 3 },
    mandos: [
      {
        boton: 'Crecer',
        icono: 'pi pi-arrow-right',
        principal: true,
        hace: E => {
          E.e = (E.e + 1) % 4;
          if (!E.e) E.vueltas++;
        },
      },
    ],
    calcula: ({ a, e }) => ({ vida: VIDAS[a], nombre: VIDAS[a].pasos[e][0], cuenta: VIDAS[a].pasos[e][1] }),
    pulsa(E, x, y) {
      E.e = SITIO.map(([a, b], i) => [Math.hypot(a - x, b - y), i]).sort((p, q) => p[0] - q[0])[0][1];
    },
    etiqueta: s => `El ciclo de la vida de la ${s.vida.nombre.toLowerCase()}. Ahora: ${s.nombre}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f0fdf4') +
      flecha(590, 100, 690, 146, '#86efac', 12) +
      flecha(690, 340, 594, 386, '#86efac', 12) +
      flecha(366, 386, 270, 340, '#86efac', 12) +
      flecha(270, 146, 366, 100, '#86efac', 12) +
      s.vida.pasos
        .map(([nombre, , dibujo], i) => {
          const [x, y] = SITIO[i],
            si = i === s.e;
          return (
            rect(x - 108, y - 92, 216, 184, '#fff', { r: 14, trazo: si ? AZUL : '#cbd5e1', g: si ? 8 : 2 }) +
            `<g transform="translate(${x} ${y - 14}) scale(.88)">${dibujo}</g>` +
            texto(nombre, x, y + 80, 21, si ? AZUL : GRIS)
          );
        })
        .join(''),
    nota: 'Elige un animal y pulsa «Crecer». También puedes tocar los dibujos. No están a la misma escala.',
    dice: s => s.cuenta,
    panel: s => ({
      lema: s.nombre,
      texto: s.cuenta,
      datos: [
        ['¿De dónde nace?', s.vida.nace],
        ['¿Cambia mucho?', s.vida.cambia],
      ],
    }),
    misiones: [
      [
        'Haz que la gallina sea adulta.',
        'Pulsa «Crecer» hasta que tenga cresta.',
        'De huevo a pollito, y de pollito a gallina.',
        s => s.a === 'g' && s.e === 3,
      ],
      [
        'Busca un animal que no nace de un huevo y míralo recién nacido.',
        'Tiene cuatro patas y pelo.',
        'Los perros nacen de su madre y toman leche: son mamíferos.',
        s => s.a === 'p' && s.e === 1,
      ],
      [
        'Encuentra al animal que se mete en una funda y se queda quieto.',
        'De pequeño es una oruga.',
        'La oruga se convierte en mariposa dentro de la crisálida.',
        s => s.a === 'm' && s.e === 2,
      ],
      [
        'Encuentra al renacuajo cuando le salen las patas.',
        'Vive en el agua y luego salta.',
        'Después perderá la cola y será una rana.',
        s => s.a === 'r' && s.e === 2,
      ],
      [
        'Da una vuelta completa: de los huevos a los huevos otra vez.',
        'Sigue pulsando «Crecer» cuando sea adulto.',
        'Por eso se llama ciclo: no tiene final.',
        s => s.vueltas > 0,
      ],
    ],
  },
};
