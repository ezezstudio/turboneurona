import { rect, circ, camino, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const EST = {
  M: ['Enana roja', 0.02, '#ef4444', 26],
  K: ['Enana naranja', 0.3, '#f97316', 34],
  G: ['Como el Sol', 1, '#facc15', 42],
  F: ['Más caliente que el Sol', 3, '#fef9c3', 54],
};

export default {
  titulo: 'La zona habitable',
  curso: '4.º',
  texto: 'Pon un planeta alrededor de una estrella y busca agua líquida.',
  simulador: true,
  cursos: {
    4: [
      'La zona habitable es la franja alrededor de una estrella en la que un planeta podría tener agua líquida en su superficie. Demasiado cerca, el agua se evapora. Demasiado lejos, se congela.',
      'También cuenta la atmósfera: el efecto invernadero sube la temperatura. La Tierra estaría a unos −18 °C sin él, y está a unos 15 °C.',
    ],
    mas4: [
      [
        'Venus y Marte',
        'Venus tiene una atmósfera densa de dióxido de carbono y unos 460 °C. Marte casi no tiene atmósfera y está a unos −60 °C de media.',
      ],
      [
        'No es prueba de vida',
        'Que un planeta esté en la zona habitable solo quiere decir que merece la pena mirarlo mejor.',
      ],
      ['La unidad astronómica', 'Una ua es la distancia media de la Tierra al Sol: unos 150 millones de kilómetros.'],
    ],
  },
  lab: {
    pestana: 'El planeta',
    inicio: { e: 'G', d: 2.5, inv: 0 },
    muestra: { d: 1, inv: 33 },
    titular: { id: 'e', nombre: 'Estrella', opciones: Object.entries(EST).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['d', 'Distancia a la estrella', 0.05, 3, 0.05, 'ua'],
      ['inv', 'Efecto invernadero', 0, 500, 1, '°C'],
    ],
    calcula(E) {
      const L = EST[E.e][1],
        eq = (278.6 * (0.7 * L) ** 0.25) / Math.sqrt(E.d) - 273.15,
        t = eq + E.inv;
      return {
        L,
        eq,
        t,
        z0: 0.95 * Math.sqrt(L),
        z1: 1.67 * Math.sqrt(L),
        agua: t < 0 ? 'hielo' : t > 100 ? 'vapor' : 'líquida',
      };
    },
    etiqueta: s => `Planeta a ${numero(s.d, 2)} unidades astronómicas, a ${numero(s.t, 0)} grados`,
    dibuja(s) {
      const X = d => 90 + d * 280,
        c = s.agua === 'hielo' ? '#e0f2fe' : s.agua === 'vapor' ? '#f97316' : '#0ea5e9';
      return (
        rect(0, 0, 960, 480, '#0f172a') +
        serie(50, i => circ((i * 197) % 960, (i * 89) % 480, 1.6, '#fff')) +
        `<clipPath id="zh"><rect x="90" y="0" width="870" height="480"/></clipPath><g clip-path="url(#zh)">` +
        circ(90, 240, s.z1 * 280, '#22c55e', { op: 0.35 }) +
        circ(90, 240, s.z0 * 280, '#0f172a') +
        '</g>' +
        circ(90, 240, EST[s.e][3], EST[s.e][2]) +
        segmento(X(s.d), 210, X(s.d), 60, '#fff', 2, { guion: true }) +
        circ(X(s.d), 240, 24, c, { trazo: '#fff', g: 3 }) +
        (s.agua === 'líquida' ? camino(`M${X(s.d) - 14} 232q8 -10 16 -2q8 6 2 12q-10 4 -18 -10z`, '#22c55e') : '') +
        texto(`${numero(s.t, 0)} °C`, X(s.d) > 880 ? 880 : X(s.d), 48, 28, '#fff') +
        serie(3, i => texto(`${i + 1} ua`, X(i + 1) > 920 ? 910 : X(i + 1), 460, 20, '#cbd5e1')) +
        (s.z1 < 3
          ? texto('zona habitable', Math.min(800, X((s.z0 + s.z1) / 2) + 40), 400, 22, '#86efac')
          : texto('zona habitable', 760, 400, 22, '#86efac'))
      );
    },
    nota: 'Las distancias están a escala; los tamaños, no. Se supone un planeta que refleja el 30 % de la luz, como la Tierra. El límite de 100 °C vale para una presión como la nuestra.',
    dice: s =>
      s.agua === 'hielo'
        ? 'El agua está congelada.'
        : s.agua === 'vapor'
          ? 'El agua se ha evaporado.'
          : 'Puede haber agua líquida.',
    panel: s => ({
      cifra: ['Temperatura media', `${numero(s.t, 0)} °C`],
      datos: [
        ['Sin atmósfera', `${numero(s.eq, 0)} °C`],
        ['Zona habitable', `${numero(s.z0, 2)} a ${numero(s.z1, 2)} ua`],
        ['Agua', s.agua],
      ],
    }),
    misiones: [
      [
        'Imita a la Tierra: 1 ua del Sol y unos 15 °C.',
        'Añade el efecto invernadero que falta.',
        'Unos 33 grados: eso es lo que nos da la atmósfera.',
        s => s.e === 'G' && s.d === 1 && Math.abs(s.t - 15) <= 2,
      ],
      [
        'Convierte en un horno un planeta que está a 0,7 ua del Sol, como Venus: más de 400 °C.',
        'La distancia sola no basta.',
        'Venus es más caliente que Mercurio, aunque esté más lejos del Sol.',
        s => s.e === 'G' && Math.abs(s.d - 0.7) < 0.01 && s.t > 400,
      ],
      [
        'Consigue agua líquida alrededor de una enana roja.',
        'Es una estrella muy débil: hay que arrimarse.',
        'La mayoría de las estrellas son enanas rojas, y allí buscan muchos telescopios.',
        s => s.e === 'M' && s.agua === 'líquida' && s.d >= s.z0 && s.d <= s.z1,
      ],
      [
        'Descongela un planeta a 2 ua o más de una estrella como el Sol.',
        'Hace falta una atmósfera que abrigue.',
        'Con bastante efecto invernadero, un planeta lejano también puede tener agua líquida.',
        s => s.e === 'G' && s.d >= 2 && s.agua === 'líquida',
      ],
    ],
  },
};
