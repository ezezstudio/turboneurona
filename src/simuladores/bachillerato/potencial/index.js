import { TINTA, GRIS, AZUL, VERDE, ROJO, MORADO, rect, circ, texto, serie, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const sim = E => {
  let v = E.r,
    sa = [],
    n = 0,
    ult = -99;
  for (let i = 0; i < 400; i++) {
    const t = i / 4;
    let e = 0;
    for (let k = 0; k < E.k; k++) {
      const t0 = 5 + k * E.d;
      if (t >= t0 && t < t0 + 1.5) e = E.i;
    }
    const d = t - ult;
    if (E.x && d < 4)
      v =
        d < 1 ? -55 + 90 * d : d < 2.2 ? 35 - (115 * (d - 1)) / 1.2 : d < 4 ? -80 + ((E.r + 80) * (d - 2.2)) / 1.8 : v;
    else {
      v += 0.25 * (-(v - E.r) / 4 + e);
      if (E.x && v >= -55 && d > 4) {
        ult = t;
        n++;
      }
    }
    sa.push([t, v]);
  }
  return { sa, n };
};

export default {
  titulo: 'El impulso nervioso',
  curso: '1.º',
  texto: 'Estimula una neurona y mira cómo se dispara.',
  simulador: true,
  cursos: {
    1: [
      'En reposo, el interior de una neurona está a unos −70 milivoltios respecto al exterior. Lo mantiene la bomba de sodio y potasio, que saca tres Na⁺ y mete dos K⁺ gastando ATP.',
      'Si un estímulo sube el potencial hasta el umbral, unos −55 mV, se abren los canales de sodio, este entra de golpe y el potencial llega a +35 mV. Luego sale potasio y vuelve al reposo. Es el potencial de acción.',
      'Es una ley de todo o nada: por debajo del umbral no pasa nada; por encima, el impulso es siempre igual. La intensidad del estímulo se nota en cuántos impulsos hay, no en su altura.',
    ],
    mas1: [
      [
        'El periodo refractario',
        'Después de un impulso, la neurona no puede disparar otro durante unos milisegundos. Por eso el impulso avanza en un solo sentido.',
      ],
      [
        'La mielina',
        'Aísla el axón, y el impulso salta de un nodo de Ranvier al siguiente: hasta 120 m/s, frente a 1 m/s sin ella. La esclerosis múltiple la daña.',
      ],
      ['La sinapsis', 'Al llegar al final, el impulso libera neurotransmisores, que pasan el mensaje a otra célula.'],
      ['Anestesia', 'La del dentista bloquea los canales de sodio: el dolor no llega al cerebro.'],
    ],
  },
  lab: {
    pestana: 'La neurona',
    inicio: { i: 5, k: 1, d: 10, r: -70, x: 1, c: 0 },
    muestra: { i: 16, c: 30 },
    mandos: [
      ['i', 'Intensidad del estímulo', 0, 40, 1, ''],
      ['k', 'Número de estímulos', 1, 12, 1, ''],
      ['d', 'Cada cuánto', 2, 20, 1, 'ms'],
      ['r', 'Potencial de reposo', -90, -60, 1, 'mV'],
      {
        id: 'x',
        nombre: 'Canales de sodio',
        opciones: [
          [1, 'Libres'],
          [0, 'Con anestesia'],
        ],
      },
    ],
    continuo: true,
    anima(E, dt) {
      E.c = (E.c + dt * 18) % 100;
    },
    calcula(E) {
      const o = sim(E),
        m = Math.max(...o.sa.map(p => p[1]));
      return { ...o, pi: m, ah: o.sa[Math.min(399, Math.floor(E.c * 4))][1] };
    },
    etiqueta: s => (s.n && s.sa ? `La neurona ${s.pi > 0 ? 'dispara' : 'no dispara'}` : 'Reposo'),
    dibuja(s) {
      const g = grafica({
          x: 80,
          y: 20,
          w: 840,
          h: 290,
          ejeX: [0, 100, 10, 'ms'],
          ejeY: [-100, 50, 25, 'mV'],
          curvas: [
            { pts: s.sa, color: AZUL, g: 4 },
            {
              pts: [
                [0, -55],
                [100, -55],
              ],
              color: ROJO,
              guion: true,
              g: 2.5,
            },
          ],
          puntos: [[s.c, s.ah, ROJO]],
        }),
        n = s.ah > -50,
        k = s.ah < s.r - 2;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        texto('umbral', 912, g.Y(-55) - 8, 20, ROJO, 'end') +
        rect(80, 396, 840, 26, '#fde68a', { trazo: '#a16207' }) +
        serie(14, i => circ(110 + i * 60, 382, 8, ROJO)) +
        serie(n ? 9 : 2, i => circ(130 + i * 90, 444, 8, ROJO)) +
        serie(k ? 4 : 10, i => circ(100 + i * 84, 462, 8, MORADO)) +
        serie(k ? 8 : 2, i => circ(140 + i * 100, 366, 8, MORADO)) +
        serie(3, i => rect(260 + i * 220, 390, 26, 38, n ? VERDE : '#94a3b8', { r: 4, trazo: TINTA })) +
        texto('fuera', 40, 384, 20, GRIS) +
        texto('dentro', 40, 456, 20, GRIS)
      );
    },
    nota: 'Puntos rojos, sodio; morados, potasio. Las piezas grises son canales de sodio, que se ponen verdes al abrirse. Modelo simplificado.',
    panel: s => ({
      datos: [
        ['Máximo', `${s.pi < 0 ? '−' : '+'}${numero(Math.abs(s.pi), 0)} mV`],
        ['Reposo', `−${-s.r} mV`],
      ],
      texto: s.pi > 0 ? 'Todos los impulsos llegan a la misma altura.' : 'No llega al umbral: la señal se apaga.',
    }),
    misiones: [
      [
        'Consigue que un solo estímulo dispare la neurona.',
        'Súbelo hasta pasar la línea roja.',
        'En cuanto llega a −55 mV, el resto va solo.',
        s => s.k === 1 && s.pi > 0,
      ],
      [
        'Haz que dispare con estímulos demasiado débiles por separado (10 o menos).',
        'Manda varios muy seguidos.',
        'Es la suma temporal: cada uno sube un poco antes de que se apague el anterior.',
        s => s.i <= 10 && s.pi > 0,
      ],
      [
        'Con un estímulo de 35 o más, comprueba si el impulso es más alto.',
        'Mira el máximo.',
        'Igual: todo o nada.',
        s => s.i >= 35 && s.k === 1 && s.pi > 0,
      ],
      [
        'Pon anestesia y un estímulo de 30 o más.',
        'Bloquea los canales.',
        'Sin sodio no hay impulso, por fuerte que sea el estímulo.',
        s => !s.x && s.i >= 30,
      ],
    ],
  },
};
