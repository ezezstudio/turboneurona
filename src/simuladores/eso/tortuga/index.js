import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, linea, texto } from '../../../motor/trazos.js';

const cam = E => {
  const p = [[0, 0]];
  let x = 0,
    y = 0,
    a = 0,
    v = 0;
  const da = (n, l, g) => {
    for (let i = 0; i < n; i++) {
      x += l * Math.cos((a * Math.PI) / 180);
      y += l * Math.sin((a * Math.PI) / 180);
      p.push([x, y]);
      a += g;
      v += g;
    }
  };
  for (let j = 0; j < E.m; j++) {
    da(E.n, E.l, E.g);
    a += E.h;
  }
  return { p, v, cierra: Math.hypot(x, y) < 0.5 };
};

export default {
  titulo: 'Programar con bucles',
  curso: '1.º a 3.º',
  texto: 'Dibuja figuras con repeticiones y ángulos.',
  simulador: true,
  cursos: {
    1: [
      'Un bucle repite unas instrucciones. «Repite 4 veces: avanza y gira 90 grados» dibuja un cuadrado con dos órdenes en vez de ocho.',
      'Para cerrar un polígono hay que girar en total una vuelta entera: 360 grados entre el número de lados.',
    ],
    2: [
      'Un bucle dentro de otro se llama bucle anidado. Repetir un cuadrado girando un poco cada vez dibuja una flor.',
      'Las variables guardan valores que se pueden cambiar: aquí, el lado, el ángulo y las repeticiones.',
    ],
    3: [
      'Si giras un múltiplo de 360 grados, la figura se cierra. Con 5 lados y 144 grados das dos vueltas: sale una estrella.',
      'Una función guarda un dibujo con un nombre para usarlo cuando quieras: «cuadrado(80)».',
    ],
    mas3: [
      [
        'Logo',
        'La tortuga nació en 1967 en el lenguaje Logo, de Seymour Papert y su equipo, para que niñas y niños aprendieran geometría programando.',
      ],
    ],
  },
  lab: {
    pestana: 'El programa',
    inicio: { n: 3, g: 90, l: 100, m: 1, h: 0 },
    muestra: { n: 4, m: 12, h: 30, l: 90 },
    mandos: [
      ['n', 'Repite', 1, 20, 1, 'veces'],
      ['l', 'Avanza', 20, 200, 10, 'pasos'],
      ['g', 'Gira', 0, 180, 1, '°'],
      ['m', 'Repite el dibujo', 1, 36, 1, 'veces'],
      ['h', 'Entre dibujos, gira', 0, 180, 5, '°'],
    ],
    calcula: cam,
    etiqueta: s => `Dibujo de ${s.p.length - 1} segmentos, ${s.cierra ? 'cerrado' : 'abierto'}`,
    dibuja(s) {
      const X = s.p.map(q => q[0]),
        Y = s.p.map(q => q[1]),
        a = Math.min(...X),
        b = Math.max(...X),
        c = Math.min(...Y),
        d = Math.max(...Y),
        k = Math.min(1.6, 540 / Math.max(1, b - a), 420 / Math.max(1, d - c)),
        P = ([x, y]) => [650 + (x - (a + b) / 2) * k, 240 - (y - (c + d) / 2) * k],
        u = s.p.at(-1);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(16, 16, 320, 448, '#1e293b', { r: 10 }) +
        [
          ...(s.m > 1 ? [[0, `repite ${s.m} veces:`, '#fde047']] : []),
          [s.m > 1 ? 1 : 0, `repite ${s.n} ${s.n === 1 ? 'vez' : 'veces'}:`, '#fde047'],
          [s.m > 1 ? 2 : 1, `avanza ${s.l}`, '#7dd3fc'],
          [s.m > 1 ? 2 : 1, `gira ${s.g}°`, '#86efac'],
          ...(s.m > 1 ? [[1, `gira ${s.h}°`, '#86efac']] : []),
        ]
          .map(([i, t, c2], j) => texto(t, 38 + i * 32, 66 + j * 44, 25, c2, 'start'))
          .join('') +
        linea(s.p.map(P), s.cierra ? VERDE : AZUL, s.p.length > 100 ? 2 : 4) +
        circ(...P(s.p[0]), 7, ROJO) +
        circ(...P(u), 9, NARANJA, { trazo: '#fff' }) +
        texto(s.cierra ? 'figura cerrada' : 'abierta', 940, 460, 22, s.cierra ? VERDE : GRIS, 'end')
      );
    },
    nota: 'El punto rojo es la salida. Si el dibujo es muy grande, se ve más pequeño.',
    panel: s => ({
      datos: [
        ['Segmentos', s.p.length - 1],
        ['Giro del primer bucle', `${s.n * s.g}°`],
        ['¿Vuelve al principio?', s.cierra ? 'Sí' : 'No'],
      ],
      texto:
        s.n * s.g === 360 && s.m === 1
          ? 'Una vuelta justa: es un polígono regular.'
          : (s.n * s.g) % 360 === 0 && s.g && s.m === 1
            ? `Da ${(s.n * s.g) / 360} vueltas: puede salir una estrella.`
            : 'Para cerrar, el giro total tiene que ser múltiplo de 360.',
    }),
    misiones: [
      [
        'Dibuja un cuadrado.',
        'Cuatro lados y una vuelta entera.',
        '4 × 90 = 360.',
        s => s.m === 1 && s.n === 4 && s.g === 90,
      ],
      [
        'Dibuja un triángulo de lados iguales.',
        'No se gira 60: se gira lo de fuera.',
        '360 : 3 = 120. La tortuga gira el ángulo exterior.',
        s => s.m === 1 && s.n === 3 && s.g === 120,
      ],
      [
        'Dibuja una estrella de cinco puntas.',
        'Cinco repeticiones y dos vueltas en total.',
        '720 : 5 = 144 grados.',
        s => s.m === 1 && s.n === 5 && s.g === 144,
      ],
      [
        'Dibuja una flor: repite 12 veces un polígono cerrado y que todo vuelva a su sitio.',
        'El giro entre dibujos, por 12, tiene que dar 360.',
        'Un bucle dentro de otro: con cinco órdenes, decenas de líneas.',
        s => s.m === 12 && s.h === 30 && s.n >= 3 && s.g > 0 && (s.n * s.g) % 360 === 0,
      ],
    ],
  },
};
