import { TINTA, ROJO, MORADO, rect, circ, poli, linea, texto, serie, segmento } from '../../../motor/trazos.js';

export default {
  titulo: 'Perspectiva cónica',
  curso: '1.º y 2.º',
  texto: 'Coloca el punto de vista y mira a dónde van las líneas.',
  cursos: {
    1: [
      'La perspectiva cónica dibuja las cosas como las ve un ojo o una cámara: lo lejano, más pequeño. Las rectas paralelas que se alejan se juntan en un punto de fuga.',
      'La línea del horizonte está siempre a la altura de los ojos. Lo que queda por encima se ve desde abajo; lo que queda por debajo, desde arriba.',
      'Si una cara está de frente, hay un solo punto de fuga: es la frontal. Si el objeto está girado, hay dos: es la oblicua.',
    ],
    2: [
      'Los elementos son el punto de vista, el plano del cuadro, la línea de tierra, la línea de horizonte y el punto principal. La distancia del punto de vista al cuadro decide cuánto se abre la perspectiva.',
      'El cono visual recomendable no pasa de 60°. Fuera de él, las figuras se deforman.',
      'Los puntos de fuga de dos direcciones perpendiculares se hallan trazando desde el punto de vista paralelas a ellas.',
    ],
    mas1: [
      [
        'Brunelleschi',
        'La demostró en Florencia hacia 1415 con un espejo y una tabla pintada. Cambió la pintura para siempre.',
      ],
    ],
    mas2: [
      [
        'Tres puntos de fuga',
        'Si miras hacia arriba a un rascacielos, las verticales también se juntan. Es lo que se ve en muchas fotos de edificios.',
      ],
    ],
  },
  lab: {
    pestana: 'La escena',
    inicio: { h: 1.7, d: 8, g: 0, x: 3, l: 1 },
    muestra: { g: 30, x: 0, h: 5 },
    mandos: [
      ['h', 'Altura de los ojos', 0.2, 10, 0.1, 'm'],
      ['d', 'Distancia', 5, 25, 0.5, 'm'],
      ['g', 'Giro del edificio', 0, 90, 5, '°'],
      ['x', 'Te mueves a los lados', -8, 8, 0.5, 'm'],
      {
        id: 'l',
        nombre: 'Líneas de fuga',
        opciones: [
          [1, 'Visibles'],
          [0, 'Ocultas'],
        ],
      },
    ],
    calcula(E) {
      const F = 470,
        a = (E.g * Math.PI) / 180,
        m = E.g % 90 === 0,
        f1 = m ? null : 480 + (F * Math.sin(a)) / Math.cos(a),
        f2 = m ? null : 480 - (F * Math.cos(a)) / Math.sin(a);
      return { F, an: a, fr: m, f1, f2, H: 220 };
    },
    etiqueta: s => (s.fr ? 'Perspectiva frontal con un punto de fuga' : 'Perspectiva oblicua con dos puntos de fuga'),
    dibuja(s) {
      const c = Math.cos(s.an),
        n = Math.sin(s.an),
        P = (u, v, z) => {
          const X = u * c + v * n - s.x,
            Y = Math.max(0.6, -u * n + v * c + s.d + 3);
          return [480 + (s.F * X) / Y, s.H - (s.F * (z - s.h)) / Y, Y];
        },
        q = p => p.slice(0, 2),
        W = 3,
        H = 4,
        base = [
          [-W, -W],
          [W, -W],
          [W, W],
          [-W, W],
        ],
        cam = [s.x, -(s.d + 3)],
        caras = [
          [0, 1, 0, -1],
          [1, 2, 1, 0],
          [2, 3, 0, 1],
          [3, 0, -1, 0],
        ].filter(([i, , nx, ny]) => {
          const X = nx * c + ny * n,
            Y = -nx * n + ny * c,
            B = [base[i][0] * c + base[i][1] * n, -base[i][0] * n + base[i][1] * c];
          return (cam[0] - B[0]) * X + (cam[1] - B[1]) * Y > 0;
        }),
        col = ['#fdba74', '#ea580c', '#fdba74', '#ea580c'];
      const top = s.h > H,
        L = s.l
          ? s.fr
            ? [[480, s.H]]
            : [
                [s.f1, s.H],
                [s.f2, s.H],
              ]
          : [];
      return (
        rect(0, 0, 960, s.H, '#dbeafe') +
        rect(0, s.H, 960, 480 - s.H, '#d9f99d') +
        serie(13, i => {
          const v = -12 + i * 2,
            w = z => {
              const X = v - s.x;
              return [480 + (s.F * X) / z, s.H + (s.F * s.h) / z];
            };
          return linea([w(1.2), w(90)], '#84cc16', 1.5);
        }) +
        [4, 6, 9, 13, 20, 35]
          .map(z => segmento(0, s.H + (s.F * s.h) / z, 960, s.H + (s.F * s.h) / z, '#84cc16', 1.5))
          .join('') +
        segmento(0, s.H, 960, s.H, ROJO, 2.5) +
        caras
          .map(([i, j]) => {
            const A = base[i],
              B = base[j],
              mm = (t, z) => q(P(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, z));
            return (
              poli([mm(0, 0), mm(1, 0), mm(1, H), mm(0, H)], col[i], { trazo: TINTA, g: 3 }) +
              [0.12, 0.42, 0.72]
                .map(t =>
                  [0.6, 2.4]
                    .map(z =>
                      poli([mm(t, z), mm(t + 0.17, z), mm(t + 0.17, z + 1), mm(t, z + 1)], '#bae6fd', { trazo: TINTA }),
                    )
                    .join(''),
                )
                .join('')
            );
          })
          .join('') +
        (top
          ? poli(
              base.map(b => q(P(b[0], b[1], H))),
              '#fed7aa',
              { trazo: TINTA, g: 3 },
            )
          : '') +
        L.map(f => {
          const v = s.fr
            ? [
                [-W, -W],
                [W, -W],
              ]
            : f[0] === s.f1
              ? [
                  [W, -W],
                  [-W, -W],
                ].slice(0, 2)
              : [
                  [-W, -W],
                  [W, -W],
                ];
          return (
            v.flatMap(b => [0, H].map(z => linea([q(P(b[0], b[1], z)), f], MORADO, 1.8, { guion: true }))).join('') +
            (f[0] > -5 && f[0] < 965 ? circ(f[0], f[1], 8, MORADO) + texto('F', f[0], f[1] - 16, 24, MORADO) : '')
          );
        }).join('') +
        texto('horizonte', 950, s.H - 10, 20, ROJO, 'end') +
        rect(0, 440, 960, 40, '#fff', { op: 0.85 }) +
        texto(s.fr ? 'Frontal: un punto de fuga' : 'Oblicua: dos puntos de fuga', 480, 469, 26)
      );
    },
    nota: 'El edificio mide 6 × 6 metros y 4 de alto. Las líneas moradas pueden irse a puntos de fuga que quedan fuera del dibujo.',
    panel: s => ({
      lema: s.fr ? 'Perspectiva frontal' : 'Perspectiva oblicua',
      texto:
        s.h > 4
          ? 'Los ojos están por encima del tejado: por eso lo ves.'
          : 'El tejado queda por encima del horizonte: no lo ves.',
      datos: s.fr
        ? [['Punto de fuga', 'en el centro']]
        : [
            ['Fuga derecha', s.f1 > 960 ? 'fuera del dibujo' : 'dentro'],
            ['Fuga izquierda', s.f2 < 0 ? 'fuera del dibujo' : 'dentro'],
          ],
    }),
    misiones: [
      [
        'Pasa a una perspectiva con dos puntos de fuga, los dos dentro del dibujo.',
        'Gira el edificio hacia los 45 grados.',
        'Con 45 grados, los dos están a la misma distancia del centro.',
        s => !s.fr && s.f1 <= 960 && s.f2 >= 0,
      ],
      [
        'Mira el edificio como un pájaro: que se vea el tejado.',
        'Sube por encima de los 4 metros.',
        'Todo lo que queda por debajo del horizonte se ve desde arriba.',
        s => s.h > 4,
      ],
      [
        'Míralo como un ratón, a menos de medio metro.',
        'Baja los ojos.',
        'El horizonte baja contigo: casi todo queda por encima.',
        s => s.h < 0.5,
      ],
      [
        'De frente y bien centrado, haz que no se vea ninguna cara lateral.',
        'Sin giro y sin moverte a los lados.',
        'Solo una cara: el edificio parece plano. Por eso se suele elegir un punto de vista lateral.',
        s => s.fr && s.x === 0,
      ],
    ],
  },
};
