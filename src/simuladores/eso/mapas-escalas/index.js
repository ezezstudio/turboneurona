import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, GRIS, ROJO, TINTA, circ, linea, rect, rotulo, segmento, serie, texto } from '../../../motor/trazos.js';

/* El papel mide 16 × 8 cm y cada centímetro son 60 píxeles. El terreno está en metros, con la plaza en (0, 0) */
const CM = 60,
  ESCALAS = [5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];
/* Rutas en línea recta: [nombre, desde, hasta, x, y] */
const RUTAS = {
  c: ['De la plaza al colegio', 'Plaza', 'Colegio', 280, -108],
  p: ['De Olmeda a Villarrío', 'Olmeda', 'Villarrío', 4800, -2000],
  d: ['De Olmeda a la ciudad', 'Olmeda', 'Ciudad', 38400, -11200],
};
const largo = r => Math.hypot(r[3], r[4]);
const metros = m => (m >= 1000 ? `${numero(m / 1000, 1)} km` : `${numero(m)} m`);
/* Calles de Olmeda, en metros */
const CALLES = [
  [-420, 0, 420, 0],
  [0, -260, 0, 260],
  [-420, -110, 420, -110],
  [-300, 130, 330, 130],
  [280, -260, 280, 200],
  [-220, -260, -220, 200],
];

export default {
  titulo: 'Mapas y escalas',
  curso: '1.º',
  texto: 'Cambia la escala de un mapa, mide con la regla y calcula distancias de verdad.',
  cursos: {
    1: [
      'La escala dice cuántas veces es más pequeño el mapa que la realidad. En 1:50.000, un centímetro del papel son 50.000 centímetros del terreno, es decir, 500 metros.',
      'Para calcular: distancia real = distancia en el mapa × el número de la escala. El resultado sale en centímetros: para pasarlo a metros, quita dos ceros; a kilómetros, cinco.',
      'Una escala grande, como 1:5.000, enseña poco terreno con mucho detalle: un plano de calles. Una escala pequeña, como 1:1.000.000, enseña mucho terreno con poco detalle: un país.',
    ],
    mas1: [
      [
        'La escala gráfica',
        'Es la barrita dibujada en el mapa. Tiene una ventaja: si fotocopias el mapa más grande o lo amplías en una pantalla, sigue siendo verdad. La numérica, no.',
      ],
      [
        '¿Grande o pequeña?',
        '1:5.000 es una división: 1 entre 5.000. Es un número mayor que 1 entre 1.000.000. Por eso se dice que es una escala más grande.',
      ],
      [
        'Ningún mapa es perfecto',
        'La Tierra es una esfera y el papel es plano. Todas las proyecciones deforman algo: las formas, las distancias o las superficies.',
      ],
    ],
  },
  dibujo: lamina('#ecfccb', d => {
    d.linea(
      [
        [0, 60],
        [40, 50],
        [70, 66],
        [110, 40],
        [160, 46],
      ],
      '#38bdf8',
      7,
    );
    d.linea(
      [
        [20, 0],
        [48, 34],
        [120, 70],
        [134, 90],
      ],
      '#d97706',
      4,
    );
    d.circulo(48, 34, 6, '#dc2626');
    d.circulo(120, 70, 6, '#dc2626');
    d.caja(84, 8, 64, 9, '#fff', { trazo: '#1e293b', g: 1.5 });
    d.caja(84, 8, 16, 9, '#1e293b');
    d.caja(116, 8, 16, 9, '#1e293b');
    d.texto('1:50.000', 116, 26, 11);
  }),
  lab: {
    pestana: 'Medidas',
    inicio: { e: 2, r: 'c' },
    muestra: { e: 3, r: 'p' },
    titular: {
      id: 'r',
      nombre: 'Ruta',
      opciones: [
        ['c', 'Al colegio'],
        ['p', 'Al pueblo'],
        ['d', 'A la ciudad'],
      ],
    },
    mandos: [['e', 'Escala', 0, ESCALAS.length - 1, 1, v => `1:${numero(ESCALAS[v])}`]],
    calcula({ e, r }) {
      const escala = ESCALAS[e],
        ruta = RUTAS[r],
        real = largo(ruta),
        cm = (real * 100) / escala;
      return { escala, ruta, real, cm, cabe: (Math.abs(ruta[3]) * 100) / escala <= 14, unCm: escala / 100 };
    },
    etiqueta: s =>
      `Un mapa a escala 1:${numero(s.escala)}. ${s.ruta[0]} hay ${numero(s.cm, 1)} centímetros en el papel`,
    dibuja(s) {
      const k = (CM * 100) / s.escala,
        ox = 110,
        oy = 330,
        X = m => ox + m * k,
        Y = m => oy + m * k;
      const cerca = s.escala <= 25000,
        [, desde, hasta, x, y] = s.ruta;
      const pueblo = (mx, my, r, nombre) => {
        const px = X(mx),
          py = Y(my);
        if (px > 1000 || py < -40) return '';
        return (
          circ(px, py, Math.max(9, r * k), '#fca5a5', { trazo: '#b91c1c', op: 0.9 }) +
          (nombre === desde || nombre === hasta ? '' : rotulo(nombre, px, py + Math.max(9, r * k) + 24, 19))
        );
      };
      const barra = CM * 2;
      return (
        rect(0, 0, 960, 480, '#ecfccb') +
        /* Río y carreteras */
        linea(
          [
            [-40000, 9000],
            [-6000, 700],
            [-800, 420],
            [1200, 620],
            [3400, -500],
            [5600, -1500],
            [14000, -1200],
            [26000, -7000],
            [60000, -6000],
            [170000, -20000],
          ].map(([a, b]) => [X(a), Y(b)]),
          '#38bdf8',
          Math.max(4, 40 * k),
        ) +
        linea(
          [
            [-40000, -4000],
            [-5000, -300],
            [0, 0],
            [420, 0],
            [1500, -400],
            [4800, -2000],
            [16000, -3000],
            [38400, -11200],
            [70000, -16000],
            [170000, -26000],
          ].map(([a, b]) => [X(a), Y(b)]),
          '#d97706',
          Math.max(4, 14 * k),
        ) +
        (cerca
          ? CALLES.map(([a, b, c, d]) => segmento(X(a), Y(b), X(c), Y(d), '#fff', Math.max(3, 16 * k))).join('') +
            serie(18, i => {
              const a = -390 + (i % 6) * 125,
                b = -95 + Math.floor(i / 6) * 108;
              return rect(X(a), Y(b), 70 * k, 70 * k, '#fdba74');
            })
          : pueblo(0, 0, 420, 'Olmeda')) +
        (s.escala > 10000 ? pueblo(4800, -2000, 520, 'Villarrío') : '') +
        (s.escala > 100000 ? pueblo(38400, -11200, 4200, 'Ciudad') + pueblo(16000, -3000, 600, 'El Pinar') : '') +
        segmento(X(0), Y(0), X(x), Y(y), ROJO, 4, { guion: '9 7' }) +
        circ(X(0), Y(0), 8, ROJO, { trazo: '#fff', g: 2 }) +
        circ(X(x), Y(y), 8, ROJO, { trazo: '#fff', g: 2 }) +
        rotulo(desde, X(0), Y(0) + 34, 20, ROJO) +
        (s.cabe ? rotulo(hasta, Math.min(890, X(x)), Math.max(30, Y(y) - 18), 20, ROJO) : '') +
        /* Regla y escala gráfica */
        rect(0, 436, 960, 44, '#fef3c7', { trazo: '#b45309', g: 2 }) +
        serie(
          17,
          i =>
            segmento(i * CM, 436, i * CM, i % 5 ? 448 : 454, TINTA, 2) +
            (i && i < 16 ? texto(i, i * CM, 472, 17, GRIS) : ''),
        ) +
        rect(20, 16, barra + 270, 58, '#fff', { r: 5, op: 0.95 }) +
        rect(36, 32, barra / 2, 10, TINTA) +
        rect(36 + barra / 2, 32, barra / 2, 10, '#fff', { trazo: TINTA, g: 2 }) +
        texto(`0`, 36, 64, 17) +
        texto(metros(s.unCm * 2), 36 + barra, 64, 17) +
        texto(`1:${numero(s.escala)}`, 40 + barra + 145, 52, 21, AZUL)
      );
    },
    nota: 'La regla de abajo está en centímetros del papel. Los pueblos son inventados.',
    dice: s =>
      s.cabe
        ? `En el papel hay ${numero(s.cm, 1)} cm. En el terreno, ${metros(s.real)}.`
        : `La ruta mediría ${numero(s.cm, 1)} cm: no cabe en el papel. Usa una escala más pequeña.`,
    panel: s => ({
      cifra: ['1 cm del mapa son', metros(s.unCm)],
      texto: s.ruta[0],
      datos: [
        ['En el mapa', `${numero(s.cm, 1)} cm`],
        ['Por la escala', `× ${numero(s.escala)}`],
        ['En el terreno', metros(s.real)],
        [
          'Se usa para',
          s.escala <= 10000
            ? 'planos de calles'
            : s.escala <= 50000
              ? 'mapas de senderismo'
              : s.escala <= 250000
                ? 'mapas de una comarca'
                : 'mapas de una región o un país',
        ],
      ],
    }),
    misiones: [
      [
        'Busca la escala en la que de la plaza al colegio hay unos 6 cm.',
        'Hace falta mucho detalle: el número de la escala tiene que ser pequeño.',
        '6 cm × 5.000 = 30.000 cm, que son 300 m.',
        s => s.r === 'c' && s.e === 0,
      ],
      [
        'Haz que un centímetro sea justo un kilómetro.',
        'Un kilómetro son 100.000 centímetros.',
        'En 1:100.000 los centímetros del mapa se leen como kilómetros.',
        s => s.escala === 100000,
      ],
      [
        'Lleva a la vista toda la ruta al pueblo, con el mayor detalle posible.',
        'Si no cabe, baja la escala un paso.',
        'Cuanto más terreno quieres ver, menos detalle tienes.',
        s => s.r === 'p' && s.e === 3,
      ],
      [
        'Haz lo mismo con la ruta a la ciudad.',
        'Son 40 km y el papel tiene 16 cm.',
        'A 1:500.000 los 40 km miden 8 cm.',
        s => s.r === 'd' && s.e === 6,
      ],
      [
        '¿A qué escala mide 4 cm la ruta a la ciudad?',
        'Divide la distancia real, en centímetros, entre 4.',
        '4.000.000 cm entre 4 son 1.000.000.',
        s => s.r === 'd' && s.e === 7,
      ],
    ],
  },
};
