import { TINTA, AZUL, VERDE, ROJO, NARANJA, rect, circ, poli, linea, texto, flecha } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const G = { t: ['Tierra', 9.8], l: ['Luna', 1.62], m: ['Marte', 3.71] },
  R = Math.PI / 180;

export default {
  titulo: 'Tiro parabólico',
  curso: '1.º',
  texto: 'Lanza con distinto ángulo y velocidad hasta dar en el blanco.',
  simulador: true,
  cursos: {
    1: [
      'Un tiro parabólico es la suma de dos movimientos independientes: horizontal uniforme, x = v₀ cos α · t, y vertical uniformemente acelerado, y = h + v₀ sen α · t − ½gt².',
      'En el punto más alto, la velocidad vertical es 0, pero la horizontal no cambia. Desde el suelo, el alcance es v₀² sen 2α : g, y es máximo con 45 grados.',
      'Dos ángulos complementarios, como 30 y 60, dan el mismo alcance.',
    ],
    mas1: [
      [
        'Sin aire',
        'Este modelo no tiene en cuenta el rozamiento del aire. Un balón de fútbol real llega bastante menos lejos.',
      ],
      [
        'Si sales desde más alto',
        'El ángulo óptimo baja de 45. Por eso el lanzamiento de peso se hace con unos 35 o 40 grados.',
      ],
    ],
  },
  lab: {
    pestana: 'El lanzamiento',
    inicio: { g: 't', v: 20, a: 30, h: 0, d: 55, t: 0, va: false },
    muestra: { a: 50, v: 24, t: 2.4, d: 57 },
    mandos: [
      ['v', 'Velocidad inicial', 5, 40, 1, 'm/s'],
      ['a', 'Ángulo', 0, 90, 1, '°'],
      ['h', 'Altura de salida', 0, 30, 1, 'm'],
      ['d', 'Distancia de la diana', 10, 150, 1, 'm'],
      { id: 'g', nombre: 'Gravedad', opciones: Object.entries(G).map(([k, w]) => [k, w[0]]) },
      {
        boton: 'Lanzar',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.t = 0;
          E.va = true;
        },
      },
    ],
    anima(E, dt) {
      if (!E.va) return;
      const g = G[E.g][1],
        v = E.v * Math.sin(E.a * R),
        T = (v + Math.sqrt(v * v + 2 * g * E.h)) / g;
      E.t = Math.min(T, E.t + dt * Math.max(1, T / 4));
      if (E.t >= T) E.va = false;
    },
    calcula(E) {
      const g = G[E.g][1],
        vx = E.v * Math.cos(E.a * R),
        vy = E.v * Math.sin(E.a * R),
        T = (vy + Math.sqrt(vy * vy + 2 * g * E.h)) / g,
        x = vx * T;
      return {
        gr: g,
        vx,
        vy,
        T,
        al: x,
        H: E.h + (vy * vy) / 2 / g,
        da: Math.abs(x - E.d) <= 1.5,
        tt: Math.min(E.t, T),
      };
    },
    etiqueta: s => `Alcance de ${numero(s.al, 1)} metros`,
    dibuja(s) {
      const M = Math.max(s.al, s.d, 20) * 1.08,
        k = Math.min(860 / M, 370 / Math.max(s.H, 5)),
        X = v => 60 + v * k,
        Y = v => 430 - v * k,
        p = t => [X(s.vx * t), Y(s.h + s.vy * t - (s.gr * t * t) / 2)],
        P = p(s.tt),
        c = Math.min(4, 110 / s.v),
        vv = s.vy - s.gr * s.tt;
      return (
        rect(0, 0, 960, 480, { t: '#e0f2fe', l: '#1e293b', m: '#fed7aa' }[s.g]) +
        rect(0, 430, 960, 50, { t: '#84cc16', l: '#94a3b8', m: '#c2410c' }[s.g]) +
        (s.h ? rect(0, Y(s.h), 60, s.h * k, '#78716c') : '') +
        linea(
          Array.from({ length: 60 }, (_, i) => p((s.T * i) / 59)),
          '#94a3b8',
          3,
          { guion: true },
        ) +
        linea(
          Array.from({ length: 40 }, (_, i) => p((s.tt * i) / 39)),
          AZUL,
          5,
        ) +
        rect(X(s.d) - 1.5 * k, 424, 3 * k, 12, s.da ? VERDE : ROJO) +
        poli(
          [
            [X(s.d), 424],
            [X(s.d), 388],
            [X(s.d) + 26, 398],
            [X(s.d), 408],
          ],
          s.da ? VERDE : ROJO,
        ) +
        flecha(P[0], P[1], P[0] + s.vx * c, P[1], VERDE, 4) +
        (Math.abs(vv) > 0.5 ? flecha(P[0], P[1], P[0], P[1] - vv * c, ROJO, 4) : '') +
        circ(P[0], P[1], 11, NARANJA, { trazo: '#fff' }) +
        [0, 0.25, 0.5, 0.75, 1]
          .map(f => {
            const v = Math.round((M * f) / 5) * 5;
            return X(v) < 930 ? texto(`${v}`, X(v), 462, 18, '#fff') : '';
          })
          .join('') +
        texto(`t = ${numero(s.tt, 2)} s`, 930, 40, 24, s.g === 'l' ? '#fff' : TINTA, 'end')
      );
    },
    nota: 'Las flechas son las dos componentes de la velocidad: verde, horizontal; roja, vertical. La diana mide 3 metros. Sin rozamiento del aire.',
    panel: s => ({
      cifra: ['Alcance', `${numero(s.al, 1)} m`],
      datos: [
        ['Altura máxima', `${numero(s.H, 1)} m`],
        ['Tiempo de vuelo', `${numero(s.T, 2)} s`],
        ['Velocidad horizontal', `${numero(s.vx, 1)} m/s`],
        ['Velocidad vertical inicial', `${numero(s.vy, 1)} m/s`],
      ],
    }),
    misiones: [
      [
        'Da en la diana que está a 55 metros, desde el suelo, en la Tierra.',
        'v₀² sen 2α : g = 55. Prueba primero con 45 grados y sube la velocidad.',
        'Con 45°, hacen falta unos 23 m/s.',
        s => s.g === 't' && s.d === 55 && !s.h && s.da,
      ],
      [
        'Da en ella con un ángulo de más de 60 grados.',
        'Tendrás que lanzar más fuerte.',
        'Tarda más en llegar y sube mucho más.',
        s => s.g === 't' && s.d === 55 && !s.h && s.a > 60 && s.da,
      ],
      [
        'Lanza en horizontal desde 20 metros de altura y acierta en la diana a 30 metros o más.',
        'Con 0 grados, el tiempo de caída solo depende de la altura.',
        'Tarda 2,02 s, igual que si la dejaras caer.',
        s => s.a === 0 && s.h === 20 && s.d >= 30 && s.g === 't' && s.da,
      ],
      [
        'En la Luna, acierta a 100 metros o más con 15 m/s o menos.',
        'La gravedad es seis veces menor.',
        'El mismo lanzamiento llega seis veces más lejos.',
        s => s.g === 'l' && s.d >= 100 && s.v <= 15 && s.da,
      ],
    ],
  },
};
