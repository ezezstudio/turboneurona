import {
  TINTA,
  GRIS,
  AZUL,
  ROJO,
  NARANJA,
  rect,
  circ,
  texto,
  serie,
  grafica,
  segmento,
} from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Gráficas de movimiento',
  curso: '2.º a 4.º',
  texto: 'Conduce un coche y mira cómo se dibujan sus gráficas.',
  simulador: true,
  cursos: {
    2: [
      'La velocidad dice cuántos metros se recorren en cada segundo. En la gráfica de posición, una línea más inclinada es una velocidad mayor. Una línea horizontal es estar quieto.',
    ],
    3: [
      'Si la velocidad no cambia, el movimiento es uniforme: x = x₀ + v·t. La gráfica de posición es una recta y su pendiente es la velocidad.',
      'La aceleración dice cuánto cambia la velocidad en cada segundo.',
    ],
    4: [
      'Con aceleración constante: v = v₀ + a·t y x = x₀ + v₀·t + ½·a·t². La gráfica de velocidad es una recta y la de posición, una parábola.',
      'Una velocidad negativa es ir hacia atrás. El área bajo la gráfica de velocidad es la distancia.',
    ],
    mas4: [
      [
        'Distancia de frenado',
        'Va con el cuadrado de la velocidad. Al doble de velocidad se necesita cuatro veces más espacio para parar.',
      ],
    ],
  },
  lab: {
    pestana: 'Los datos',
    inicio: { x0: 0, v: 5, a: 0, t: 0, va: false },
    muestra: { v: 0, a: 2, t: 8 },
    mandos: [
      ['x0', 'Posición al empezar', 0, 100, 10, 'm'],
      ['v', 'Velocidad al empezar', -20, 30, 1, 'm/s'],
      ['a', 'Aceleración', -4, 4, 0.5, 'm/s²'],
      {
        boton: 'Arrancar',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.t = 0;
          E.va = true;
        },
      },
    ],
    calcula(E) {
      const x = t => E.x0 + E.v * t + (E.a * t * t) / 2,
        w = t => E.v + E.a * t,
        fr = E.a && -E.v / E.a > 0 ? -E.v / E.a : null;
      return { x, w, X: x(E.t), W: w(E.t), fin: x(10), wf: w(10), fr, para: fr ? x(fr) : null };
    },
    anima(E, dt) {
      if (E.va) {
        E.t = Math.min(10, E.t + dt * 1.6);
        if (E.t >= 10) E.va = false;
      }
    },
    etiqueta: s => `Coche en el metro ${numero(s.X, 0)} a ${numero(s.W, 0)} metros por segundo`,
    dibuja(s) {
      const P = m => 90 + (m + 50) * 2.4,
        c = P(Math.max(-60, Math.min(320, s.X))),
        lim = v => v;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(0, 66, 960, 30, '#94a3b8') +
        serie(
          8,
          i =>
            segmento(P(i * 50 - 50), 66, P(i * 50 - 50), 76, '#fff', 3) +
            texto(`${numero(i * 50 - 50, 0)}`, P(i * 50 - 50), 116, 17, GRIS),
        ) +
        rect(c - 26, 42, 52, 18, ROJO, { r: 5 }) +
        rect(c - 14, 28, 28, 16, ROJO, { r: 5 }) +
        circ(c - 15, 62, 7, TINTA) +
        circ(c + 15, 62, 7, TINTA) +
        grafica({
          x: 80,
          y: 165,
          w: 370,
          h: 260,
          ejeX: [0, 10, 2, 't (s)'],
          ejeY: [-100, 300, 100, 'posición (m)'],
          curvas: [{ f: s.x, color: AZUL }],
          puntos: [[s.t, lim(s.X), ROJO]],
        }) +
        grafica({
          x: 560,
          y: 165,
          w: 370,
          h: 260,
          ejeX: [0, 10, 2, 't (s)'],
          ejeY: [-60, 60, 20, 'velocidad (m/s)'],
          curvas: [{ f: s.w, color: NARANJA }],
          puntos: [[s.t, s.W, ROJO]],
        })
      );
    },
    dice: s =>
      !s.a
        ? s.v
          ? 'Velocidad constante: movimiento uniforme.'
          : 'Está quieto.'
        : s.fr && s.fr <= 10
          ? `Se para a los ${numero(s.fr, 1)} s, en el metro ${numero(s.para, 0)}.`
          : 'La velocidad cambia de forma constante.',
    panel: s => ({
      datos: [
        ['Tiempo', `${numero(s.t, 1)} s`],
        ['Posición', `${numero(s.X, 1)} m`],
        ['Velocidad', `${numero(s.W, 1)} m/s, o ${numero(s.W * 3.6, 0)} km/h`],
        ['A los 10 s', `${numero(s.fin, 0)} m`],
      ],
      texto: 'La pendiente de la gráfica azul en cada punto es el valor de la naranja.',
    }),
    misiones: [
      [
        'Haz que el coche recorra 200 metros en 10 segundos sin acelerar, saliendo del cero.',
        'Divide la distancia entre el tiempo.',
        '20 m/s son 72 km/h.',
        s => s.x0 === 0 && !s.a && s.v === 20,
      ],
      [
        'Dibuja una línea horizontal en la gráfica de velocidad que esté por debajo de cero.',
        'Va marcha atrás, siempre igual de rápido.',
        'La posición disminuye de forma uniforme.',
        s => !s.a && s.v < 0,
      ],
      [
        'Sal desde parado, en el cero, y llega al metro 200 en 10 segundos.',
        'x = ½·a·t². Con t = 10, queda x = 50·a.',
        '4 m/s²: es lo que consigue un coche deportivo normal.',
        s => s.x0 === 0 && s.v === 0 && s.a === 4,
      ],
      [
        'Frena desde 20 m/s y párate en menos de 60 metros, saliendo del cero.',
        'La aceleración tiene que ser contraria a la velocidad.',
        'Con −4 m/s² se necesitan 50 metros.',
        s => s.x0 === 0 && s.v === 20 && s.fr && s.para < 60,
      ],
      [
        'Haz que el coche avance, se pare y vuelva, y que a los 10 segundos esté donde salió.',
        'La velocidad inicial y la aceleración tienen signos contrarios. Prueba con v = −5·a.',
        'La gráfica de posición es una parábola completa.',
        s => s.v > 0 && s.a < 0 && s.fin === s.x0,
      ],
    ],
  },
};
