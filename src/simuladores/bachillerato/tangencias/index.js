import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, MORADO, rect, circ, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Tangencias',
  curso: '1.º y 2.º',
  texto: 'Busca el centro que hace tangentes una recta y dos circunferencias.',
  cursos: {
    1: [
      'Dos figuras son tangentes si se tocan en un solo punto y tienen ahí la misma dirección. El radio que va al punto de tangencia es perpendicular a la recta tangente.',
      'Dos circunferencias son tangentes exteriores si la distancia entre sus centros es la suma de los radios, e interiores si es la diferencia. El punto de contacto está siempre en la recta que une los centros.',
    ],
    2: [
      'Para encontrar el centro de la circunferencia que buscas, cruza lugares geométricos: la paralela a la recta a una distancia r, y las circunferencias concéntricas de radio R + r o R − r.',
      'Los problemas de Apolonio piden una circunferencia tangente a tres elementos: puntos, rectas o circunferencias. Se resuelven con potencia e inversión. Con tres circunferencias puede haber hasta ocho soluciones.',
    ],
    mas1: [['Enlaces', 'Un perfil suave, como el de una botella o un gancho, se dibuja encadenando arcos tangentes.']],
    mas2: [
      [
        'El eje radical',
        'Es el lugar de los puntos con la misma potencia respecto a dos circunferencias. Es perpendicular a la recta de los centros.',
      ],
    ],
  },
  lab: {
    pestana: 'La figura',
    inicio: { r: 60, x: 330, y: 150, l: 0 },
    muestra: { r: 70, x: 330, y: 350, l: 1 },
    mandos: [
      ['r', 'Radio', 20, 140, 5, ''],
      ['x', 'Centro: horizontal', 20, 640, 1, ''],
      ['y', 'Centro: vertical', 20, 460, 1, ''],
      {
        id: 'l',
        nombre: 'Lugares geométricos',
        opciones: [
          [0, 'Ocultos'],
          [1, 'Visibles'],
        ],
      },
    ],
    toca: (E, x, y) => (x < 660 ? 'c' : undefined),
    mueve(E, p, x, y) {
      E.x = Math.round(Math.max(20, Math.min(640, x)));
      E.y = Math.round(Math.max(20, Math.min(460, y)));
    },
    calcula(E) {
      const d1 = Math.hypot(E.x - 170, E.y - 270),
        d2 = Math.hypot(E.x - 475, E.y - 230),
        T = 1.6,
        t = (d, R) => (Math.abs(d - R - E.r) < T ? 1 : Math.abs(d - Math.abs(R - E.r)) < T ? 2 : 0),
        a = Math.abs(420 - E.y - E.r) < T,
        b = t(d1, 80),
        c = t(d2, 60);
      return { d1, d2, a, b, c, n: a + !!b + !!c };
    },
    etiqueta: s => `Tangente a ${s.n} de las tres figuras`,
    dibuja(s) {
      const f = k => (k ? VERDE : TINTA),
        pt = (cx, cy, R, d, k) => {
          if (!k) return '';
          const u = [(s.x - cx) / d, (s.y - cy) / d],
            q = k === 2 && s.r > R ? -1 : 1;
          return (
            segmento(cx, cy, s.x, s.y, ROJO, 2, { guion: true }) + circ(cx + u[0] * R * q, cy + u[1] * R * q, 7, ROJO)
          );
        };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (s.l
          ? segmento(0, 420 - s.r, 655, 420 - s.r, MORADO, 2.5, { guion: true }) +
            circ(170, 270, 80 + s.r, 'none', { trazo: AZUL, guion: true, g: 2.5 }) +
            (s.r !== 80 ? circ(170, 270, Math.abs(80 - s.r), 'none', { trazo: '#7dd3fc', guion: true, g: 2.5 }) : '') +
            circ(475, 230, 60 + s.r, 'none', { trazo: NARANJA, guion: true, g: 2.5 }) +
            (s.r !== 60 ? circ(475, 230, Math.abs(60 - s.r), 'none', { trazo: '#fdba74', guion: true, g: 2.5 }) : '')
          : '') +
        segmento(0, 420, 655, 420, f(s.a), 6) +
        circ(170, 270, 80, 'none', { trazo: f(s.b), g: 6 }) +
        circ(475, 230, 60, 'none', { trazo: f(s.c), g: 6 }) +
        circ(170, 270, 4, TINTA) +
        circ(475, 230, 4, TINTA) +
        circ(s.x, s.y, s.r, 'none', { trazo: '#db2777', g: 5 }) +
        circ(s.x, s.y, 7, '#db2777') +
        pt(170, 270, 80, s.d1, s.b) +
        pt(475, 230, 60, s.d2, s.c) +
        (s.a ? segmento(s.x, s.y, s.x, 420, ROJO, 2, { guion: true }) + circ(s.x, 420, 7, ROJO) : '') +
        rect(660, 0, 300, 480, '#fff') +
        [
          ['Recta', s.a, `a ${numero(420 - s.y, 0)}`],
          ['Circunferencia izquierda', s.b, `a ${numero(s.d1, 0)}`],
          ['Circunferencia derecha', s.c, `a ${numero(s.d2, 0)}`],
        ]
          .map(
            ([t, k, v], i) =>
              texto(t, 810, 80 + i * 126, 22, GRIS) +
              texto(k ? (k === 2 ? 'tangente interior' : 'tangente') : v, 810, 118 + i * 126, 28, k ? VERDE : TINTA),
          )
          .join('')
      );
    },
    nota: 'Arrastra la circunferencia rosa o afina con los mandos. Los radios de las otras dos son 80 y 60.',
    panel: s => ({
      datos: [
        ['Radio', s.r],
        ['Distancia a la recta', numero(420 - s.y, 0)],
        ['Al centro izquierdo', numero(s.d1, 1)],
        ['Al centro derecho', numero(s.d2, 1)],
      ],
      texto: s.l ? 'El centro que buscas está donde se cruzan las líneas de puntos.' : '',
    }),
    misiones: [
      [
        'Haz que tu circunferencia sea tangente a la recta.',
        'El centro, a una distancia igual al radio.',
        'Vale cualquier punto de la paralela.',
        s => s.a,
      ],
      [
        'Hazla tangente a la vez a las dos circunferencias.',
        'Enseña los lugares geométricos y busca un cruce.',
        'Está a R + r de cada centro.',
        s => s.b === 1 && s.c === 1,
      ],
      [
        'Hazla tangente a una circunferencia por dentro.',
        'La distancia tiene que ser la diferencia de los radios.',
        'Una dentro de otra, tocándose en un punto.',
        s => s.b === 2 || s.c === 2,
      ],
      [
        'Consigue que sea tangente a las tres figuras.',
        'Cambia el radio hasta que se crucen tres líneas en el mismo punto.',
        'Es uno de los problemas de Apolonio, que tiene 2.200 años.',
        s => s.n === 3,
      ],
    ],
  },
};
