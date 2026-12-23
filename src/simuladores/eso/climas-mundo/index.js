import { AZUL, ROJO, rect, texto, grafica } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const T = (t, p) => {
  const g = grafica({
    x: 90,
    y: 40,
    w: 780,
    h: 230,
    ejeX: [0, 12, 20, ''],
    ejeY: [-30, 40, 10, '°C y mm : 10'],
    sinNumeros: false,
    curvas: [{ pts: t.map((v, i) => [i + 0.5, v]), color: ROJO }],
  });
  return (
    rect(0, 0, 960, 330, '#f8fafc') +
    g +
    p
      .map((v, i) =>
        rect(g.X(i + 0.15), g.Y(Math.min(40, v / 10)), 45, g.Y(0) - g.Y(Math.min(40, v / 10)), AZUL, { op: 0.65 }),
      )
      .join('') +
    'EFMAMJJASOND'
      .split('')
      .map((l, i) => texto(l, g.X(i + 0.5), 312, 20))
      .join('')
  );
};
const ECU = T(
    [26, 26, 26, 26, 26, 26, 26, 27, 27, 27, 27, 27],
    [260, 260, 290, 280, 240, 110, 80, 60, 80, 120, 140, 210],
  ),
  DES = T([14, 16, 20, 25, 29, 31, 32, 32, 30, 26, 20, 15], [5, 4, 3, 1, 0, 0, 0, 0, 0, 1, 3, 6]),
  MED = T([10, 11, 13, 15, 19, 24, 27, 27, 23, 18, 14, 11], [65, 50, 45, 40, 28, 8, 2, 5, 28, 65, 75, 80]),
  POL = T([-26, -26, -25, -17, -6, 2, 5, 4, 0, -8, -17, -23], [4, 4, 4, 5, 5, 8, 22, 27, 18, 12, 8, 5]);

export default {
  titulo: 'Climas del mundo',
  curso: '1.º',
  texto: 'Relaciona cada lugar del mapa con su clima y su paisaje.',
  cursos: {
    1: [
      'El clima depende sobre todo de la latitud. Cerca del ecuador, el Sol cae casi vertical y hace calor todo el año. Cerca de los polos, sus rayos llegan inclinados y hace frío.',
      'También cuentan la altitud, la distancia al mar, las corrientes y el relieve. Un climograma junta la temperatura, en línea, y la lluvia, en barras.',
    ],
    mas1: [
      [
        'Tiempo y clima',
        'El tiempo es lo que hace hoy. El clima es lo habitual después de medirlo durante unos 30 años.',
      ],
      ['El hemisferio sur', 'Allí las estaciones van al revés: en enero es verano.'],
    ],
  },
  dibujo: (ctx, w, h) => {
    lamina('#dbeafe', d => {
      d.caja(0, 0, 160, 18, '#bae6fd');
      d.caja(0, 18, 160, 16, '#86efac');
      d.caja(0, 34, 160, 9, '#fde68a');
      d.caja(0, 43, 160, 14, '#22c55e');
      d.caja(0, 57, 160, 9, '#fde68a');
      d.caja(0, 66, 160, 14, '#86efac');
      d.caja(0, 80, 160, 10, '#bae6fd');
      d.circulo(80, 45, 26, '#fff', { trazo: '#475569', g: 2 });
      d.linea(
        [
          [80, 45],
          [80, 28],
        ],
        '#dc2626',
        4,
      );
    })(ctx, w, h);
  },
  taller: {
    pestana: 'Los climas',
    retos: [
      {
        nombre: 'Lee climogramas',
        tipo: 'responde',
        alto: 330,
        ayuda: [
          ['Ecuatorial', 'calor y lluvia todo el año'],
          ['Desértico', 'casi nada de lluvia'],
          ['Mediterráneo', 'verano seco'],
          ['Polar', 'siempre frío'],
        ],
        mision: [
          'Reconoce cuatro climas por su gráfica.',
          'Mira primero si la línea sube y baja mucho, y luego cuándo llueve.',
          'Con dos datos se distinguen casi todos los climas.',
        ],
        preguntas: [
          {
            dibujo: ECU,
            p: 'La línea es casi recta y llueve cada mes.',
            ops: ['Ecuatorial', 'Mediterráneo', 'Desértico'],
            explica: 'Podría ser Manaos, en la Amazonia.',
          },
          {
            dibujo: DES,
            p: 'Casi no hay barras.',
            ops: ['Desértico', 'Polar', 'Ecuatorial'],
            explica: 'Menos de 250 mm al año, y mucho calor en verano.',
          },
          {
            dibujo: MED,
            p: 'Llueve menos cuando más calor hace.',
            ops: ['Mediterráneo', 'Ecuatorial', 'Polar'],
            explica: 'Esa sequía de verano solo la tienen los climas mediterráneos.',
          },
          {
            dibujo: POL,
            p: 'Solo tres meses pasan de cero grados.',
            ops: ['Polar', 'Desértico', 'Mediterráneo'],
            explica: 'También llueve muy poco: es un desierto frío.',
          },
        ],
      },
      {
        nombre: 'En el mapa',
        tipo: 'senala',
        mapa: [-170, 80, 180, -58],
        ayuda: [
          ['Amazonia', 'América del Sur'],
          ['Sáhara', 'norte de África'],
          ['Siberia', 'norte de Asia'],
          ['Groenlandia', 'isla helada'],
        ],
        puntos: [
          ['Selva del Amazonas', -62, -4, 'clima ecuatorial.'],
          ['Desierto del Sáhara', 10, 23, 'es el desierto cálido más grande.'],
          ['Siberia', 105, 62, 'clima continental, con inviernos durísimos.'],
          ['Mar Mediterráneo', 17, 38, 'veranos secos.'],
          ['Groenlandia', -40, 72, 'clima polar.'],
          ['India', 78, 20, 'clima monzónico: seis meses de lluvia y seis secos.'],
          ['Sabana de Tanzania', 34, -5, 'clima tropical, con una estación seca.'],
        ],
        mision: [
          'Sitúa siete lugares del mundo por su clima.',
          'Fíjate en la distancia al ecuador.',
          'Los climas se repiten más o menos igual al norte y al sur del ecuador.',
        ],
      },
      {
        nombre: 'Clima y paisaje',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Cálidos'],
          ['t', 'Templados'],
          ['f', 'Fríos'],
        ],
        mision: [
          'Relaciona cada paisaje con su zona climática.',
          'Piensa en las plantas: son las que mejor cuentan el clima.',
          'La vegetación es un resumen del clima.',
        ],
        cosas: [
          ['Selva con árboles de 40 metros', 'c', 'hace falta calor y mucha agua.'],
          ['Encinar y matorral', 't', 'aguanta el verano seco: es mediterráneo.'],
          ['Tundra: musgos y líquenes', 'f', 'el suelo está helado casi todo el año.'],
          ['Sabana con acacias', 'c', 'hierba alta y pocos árboles.'],
          ['Prados siempre verdes', 't', 'es el clima oceánico: llueve todo el año.'],
          ['Taiga: bosque de abetos', 'f', 'sus hojas aguantan la nieve. Es el límite frío del clima continental.'],
          ['Oasis con palmeras', 'c', 'el agua sale del subsuelo.'],
          ['Bosque que pierde la hoja en otoño', 't', 'las estaciones están muy marcadas.'],
        ],
      },
    ],
  },
};
