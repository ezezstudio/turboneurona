import {
  TINTA,
  GRIS,
  AZUL,
  VERDE,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  camino,
  texto,
  flecha,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Lentes delgadas',
  curso: '2.º',
  texto: 'Mueve el objeto y averigua dónde se forma la imagen.',
  simulador: true,
  cursos: {
    2: [
      'Una lente convergente junta los rayos paralelos en su foco; una divergente los separa. La ecuación de las lentes delgadas es 1/s′ − 1/s = 1/f′, con distancias negativas a la izquierda de la lente (normas DIN).',
      'El aumento lateral es β = y′ : y = s′ : s. Si es negativo, la imagen está invertida. La potencia, P = 1 : f′, con f′ en metros, se mide en dioptrías.',
      'La imagen es real si los rayos se cruzan de verdad y se puede recoger en una pantalla. Es virtual si solo se cruzan sus prolongaciones.',
    ],
    mas2: [
      [
        'El ojo',
        'El cristalino cambia su curvatura para enfocar. Un miope enfoca antes de la retina: necesita lentes divergentes. Un hipermétrope, convergentes.',
      ],
      [
        'Tres rayos',
        'El paralelo al eje sale por el foco imagen. El que pasa por el centro no se desvía. El que pasa por el foco objeto sale paralelo.',
      ],
      ['La lupa', 'Es una lente convergente con el objeto más cerca que el foco.'],
    ],
  },
  lab: {
    pestana: 'La lente',
    inicio: { s: 30, f: 10, h: 4 },
    muestra: { s: 24 },
    mandos: [
      ['s', 'Distancia del objeto', 2, 60, 1, 'cm'],
      ['f', 'Distancia focal (negativa: divergente)', -30, 30, 1, 'cm'],
      ['h', 'Altura del objeto', 1, 8, 1, 'cm'],
    ],
    toca: (E, x, y) => (x < 470 ? 'o' : undefined),
    mueve(E, p, x) {
      E.s = Math.max(2, Math.min(60, Math.round((480 - x) / 7.6)));
    },
    calcula(E) {
      const z = -E.s,
        i = E.f === 0 ? null : 1 / E.f + 1 / z,
        si = i === null || Math.abs(i) < 1e-9 ? null : 1 / i,
        b = si === null ? null : si / z;
      return { si, b, hi: b === null ? null : b * E.h, P: E.f ? 100 / E.f : null, real: si > 0, sin: E.f === 0 };
    },
    etiqueta: s =>
      s.sin
        ? 'Sin lente'
        : s.si === null
          ? 'La imagen se forma en el infinito'
          : `Imagen ${s.real ? 'real' : 'virtual'} a ${numero(Math.abs(s.si), 1)} centímetros`,
    dibuja(s) {
      const k = 7.6,
        ky = 13,
        X = v => 480 + v * k,
        Y = v => 230 - v * ky,
        xo = X(-s.s),
        yo = Y(s.h),
        fl = (x, y, c, g) => flecha(x, 230, x, y, c, g);
      let r = '',
        im = '';
      if (!s.sin) {
        const ry = (y0, c, m) => {
          const y = q => y0 + m * q;
          let o = segmento(xo, yo, 480, Y(y0), c, 3) + segmento(480, Y(y0), X(70), Y(y(70)), c, 3);
          if (s.si !== null && s.si < 0)
            o += segmento(480, Y(y0), X(Math.max(-70, s.si)), Y(y(Math.max(-70, s.si))), c, 2, {
              guion: true,
              op: 0.7,
            });
          return o;
        };
        r = ry(s.h, ROJO, -s.h / s.f) + ry(0, VERDE, -s.h / s.s);
        if (Math.abs(s.s - s.f) > 0.5) {
          const y0 = (-s.h * s.f) / (s.s - s.f);
          if (Math.abs(y0) < 16) r += ry(y0, NARANJA, 0);
        }
        if (s.si !== null && Math.abs(s.si) <= 62)
          im = `<g opacity="${s.real ? 1 : 0.6}">${fl(X(s.si), Y(s.hi), MORADO, 8)}</g>`;
      }
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(0, 230, 960, 230, GRIS, 2.5) +
        `<g clip-path="inset(0)">${r}</g>` +
        (s.sin
          ? ''
          : s.f > 0
            ? camino('M480 60Q515 230 480 400Q445 230 480 60Z', '#7dd3fc', { trazo: AZUL, g: 3, op: 0.7 })
            : camino('M462 60H498Q474 230 498 400H462Q486 230 462 60Z', '#7dd3fc', { trazo: AZUL, g: 3, op: 0.7 })) +
        (s.sin
          ? ''
          : [-1, 1]
              .map(q => circ(X(q * s.f), 230, 6, TINTA) + texto(q < 0 ? 'F' : 'F′', X(q * s.f), 260, 22))
              .join('')) +
        fl(xo, yo, AZUL, 8) +
        texto('objeto', Math.max(45, xo), 290, 20, AZUL) +
        im +
        rect(0, 405, 960, 75, '#fff') +
        texto(
          s.sin
            ? 'Con focal 0 no hay lente'
            : s.si === null
              ? 'Los rayos salen paralelos: no hay imagen'
              : `Imagen ${s.real ? 'real' : 'virtual'}, ${s.b < 0 ? 'invertida' : 'derecha'} y ${Math.abs(Math.abs(s.b) - 1) < 0.001 ? 'del mismo tamaño' : Math.abs(s.b) > 1 ? 'mayor' : 'menor'}`,
          480,
          452,
          28,
          s.real ? VERDE : MORADO,
        )
      );
    },
    nota: 'Puedes arrastrar el objeto. La altura está exagerada respecto a la distancia.',
    panel: s => ({
      datos: [
        ['s', `−${s.s} cm`],
        ['s′', s.si === null ? '∞' : `${s.si < 0 ? '−' : ''}${numero(Math.abs(s.si), 1)} cm`],
        ['Aumento, β', s.b === null ? '—' : `${s.b < 0 ? '−' : ''}${numero(Math.abs(s.b), 2)}`],
        ['Potencia', s.P === null ? '—' : `${s.P < 0 ? '−' : ''}${numero(Math.abs(s.P), 1)} D`],
      ],
    }),
    misiones: [
      [
        'Haz una fotocopia: una imagen real del mismo tamaño que el objeto.',
        'Hay una distancia especial, relacionada con la focal.',
        'Al doble de la focal: s = 2f.',
        s => s.real && Math.abs(s.b + 1) < 1e-6,
      ],
      [
        'Usa la lente como lupa: imagen derecha y al menos tres veces mayor.',
        'Acerca el objeto más allá del foco.',
        'Es virtual: la ves mirando a través de la lente, pero no se puede proyectar.',
        s => s.b >= 3,
      ],
      [
        'Encuentra la posición en la que no se forma imagen.',
        'Justo en el foco.',
        'Los rayos salen paralelos. Así funciona un faro.',
        s => !s.sin && s.si === null,
      ],
      [
        'Pon unas gafas de miope de −5 dioptrías.',
        'f′ = 1 : P, en metros.',
        'Divergentes, con focal de −20 cm. La imagen siempre es virtual, derecha y menor.',
        s => s.f === -20,
      ],
    ],
  },
};
