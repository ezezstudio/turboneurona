import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, camino, linea, texto, flecha, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const M = { aire: ['Aire', 1], agua: ['Agua', 1.33], vid: ['Vidrio', 1.5], dia: ['Diamante', 2.42] },
  G = Math.PI / 180;

export default {
  titulo: 'Refracción y reflexión total',
  curso: '2.º',
  texto: 'Cambia de medio y busca el ángulo límite.',
  simulador: true,
  cursos: {
    2: [
      'Al cambiar de medio, la luz cambia de velocidad y se desvía. El índice de refracción es n = c : v. La ley de Snell dice que n₁·sen θ₁ = n₂·sen θ₂, con los ángulos medidos desde la normal, la perpendicular a la superficie.',
      'Si pasa a un medio con índice menor, se aleja de la normal. A partir de un ángulo límite, sen L = n₂ : n₁, ya no sale: hay reflexión total.',
      'La frecuencia no cambia al pasar de un medio a otro; la longitud de onda, sí: λ = λ₀ : n.',
    ],
    mas2: [
      [
        'Fibra óptica',
        'La luz va rebotando por dentro de un hilo de vidrio, con reflexión total. Así viaja Internet por el fondo del mar.',
      ],
      [
        'El brillo del diamante',
        'Su ángulo límite es de solo 24 grados. La luz entra y rebota muchas veces antes de salir.',
      ],
      ['La piscina engaña', 'Parece menos profunda de lo que es porque los rayos se desvían al salir.'],
    ],
  },
  lab: {
    pestana: 'El rayo',
    inicio: { a: 'aire', b: 'agua', t: 40 },
    muestra: { t: 50 },
    mandos: [
      { id: 'a', nombre: 'La luz viene del', opciones: Object.entries(M).map(([k, v]) => [k, v[0]]) },
      { id: 'b', nombre: 'Y llega al', opciones: Object.entries(M).map(([k, v]) => [k, v[0]]) },
      ['t', 'Ángulo de incidencia', 0, 89, 0.5, '°'],
    ],
    toca: (E, x, y) => (y < 240 && x < 480 ? 'r' : undefined),
    mueve(E, p, x, y) {
      E.t = Math.max(0, Math.min(89, Math.round((Math.atan2(Math.max(0, 480 - x), Math.max(1, 240 - y)) / G) * 2) / 2));
    },
    calcula(E) {
      const n1 = M[E.a][1],
        n2 = M[E.b][1],
        q = (n1 * Math.sin(E.t * G)) / n2,
        tot = q > 1,
        r = tot ? null : Math.asin(q) / G;
      const c1 = Math.cos(E.t * G),
        c2 = tot ? 0 : Math.cos(r * G);
      const R = tot
        ? 1
        : (((n1 * c1 - n2 * c2) / (n1 * c1 + n2 * c2)) ** 2 + ((n1 * c2 - n2 * c1) / (n1 * c2 + n2 * c1)) ** 2) / 2;
      return { n1, n2, tot, r, L: n1 > n2 ? Math.asin(n2 / n1) / G : null, R };
    },
    etiqueta: s => (s.tot ? 'Reflexión total' : `Se refracta con ${numero(s.r, 1)} grados`),
    dibuja(s) {
      const C = { aire: '#f0f9ff', agua: '#bae6fd', vid: '#a7f3d0', dia: '#ddd6fe' },
        L = 340,
        P = (t, x, y) => [480 + x * L * Math.sin(t * G), 240 + y * L * Math.cos(t * G)],
        arc = (t, x, y, c) =>
          camino(
            `M480 ${240 + y * 90}A90 90 0 0 ${x * y < 0 ? 1 : 0} ${480 + x * 90 * Math.sin(t * G)} ${240 + y * 90 * Math.cos(t * G)}`,
            'none',
            { trazo: c, g: 3 },
          );
      return (
        rect(0, 0, 960, 240, C[s.a]) +
        rect(0, 240, 960, 240, C[s.b]) +
        segmento(0, 240, 960, 240, GRIS, 3) +
        segmento(480, 10, 480, 470, GRIS, 2.5, { guion: true }) +
        linea([P(s.t, -1, -1), [480, 240]], ROJO, 8) +
        flecha(
          ...P(s.t * 1, -1, -1),
          ...[480 - 0.5 * L * Math.sin(s.t * G), 240 - 0.5 * L * Math.cos(s.t * G)],
          ROJO,
          8,
        ) +
        linea([[480, 240], P(s.t, 1, -1)], ROJO, 8, { op: Math.max(0.12, s.R).toFixed(2) }) +
        (s.tot
          ? ''
          : linea([[480, 240], P(s.r, 1, 1)], ROJO, 8, { op: Math.max(0.15, 1 - s.R).toFixed(2) }) +
            arc(s.r, 1, 1, VERDE) +
            texto(
              `${numero(s.r, 1)}°`,
              480 + 125 * Math.sin((s.r * G) / 2) + 12,
              240 + 125 * Math.cos((s.r * G) / 2) + 6,
              25,
              VERDE,
            )) +
        arc(s.t, -1, -1, AZUL) +
        texto(
          `${numero(s.t, 1)}°`,
          480 - 125 * Math.sin((s.t * G) / 2) - 14,
          240 - 125 * Math.cos((s.t * G) / 2) + 6,
          25,
          AZUL,
        ) +
        texto(`${M[s.a][0]}, n = ${numero(s.n1, 2)}`, 26, 44, 25, TINTA, 'start') +
        texto(`${M[s.b][0]}, n = ${numero(s.n2, 2)}`, 26, 458, 25, TINTA, 'start') +
        texto(
          s.tot ? 'Reflexión total' : `se refleja el ${numero(s.R * 100, 1)} %`,
          934,
          s.tot ? 300 : 458,
          s.tot ? 32 : 22,
          s.tot ? ROJO : GRIS,
          'end',
        )
      );
    },
    nota: 'Puedes arrastrar el rayo que llega.',
    panel: s => ({
      datos: [
        ['Velocidad arriba', `${numero(300000 / s.n1, 0)} km/s`],
        ['Velocidad abajo', `${numero(300000 / s.n2, 0)} km/s`],
        ['Ángulo límite', s.L ? `${numero(s.L, 1)}°` : 'no hay'],
      ],
      texto: s.L ? 'Hay ángulo límite porque la luz pasa a un medio en el que va más deprisa.' : '',
    }),
    misiones: [
      [
        'Haz que el rayo no se desvíe al entrar en el agua desde el aire.',
        'Hay un ángulo con el que siempre pasa recto.',
        'Con 0 grados: perpendicular a la superficie. Cambia la velocidad, pero no la dirección.',
        s => s.a === 'aire' && s.b === 'agua' && s.t === 0,
      ],
      [
        'Desde dentro del agua hacia el aire, busca el primer ángulo en el que hay reflexión total.',
        'Sube desde los 45 grados.',
        'Unos 48,8 grados. Un buceador que mira más de lado ve la superficie como un espejo.',
        s => s.a === 'agua' && s.b === 'aire' && s.tot && s.t <= 50,
      ],
      [
        'Encuentra la pareja con el ángulo límite más pequeño y consigue la reflexión total con menos de 30 grados.',
        'Del más denso al menos denso.',
        'Del diamante al aire: 24,4 grados.',
        s => s.tot && s.t < 30,
      ],
      [
        'Desde el aire, consigue que el rayo refractado se quede en 30 grados justos (entre 29,8 y 30,2) dentro del vidrio.',
        'sen θ₁ = 1,5 · sen 30°.',
        '48,6 grados.',
        s => s.a === 'aire' && s.b === 'vid' && s.r >= 29.8 && s.r <= 30.2,
      ],
    ],
  },
};
