import { rect, circ, elipse, poli, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const gr = v => {
  const k = Math.round(28 + 220 * Math.max(0, Math.min(1, v)));
  return `rgb(${k} ${Math.round(k * 0.965)} ${Math.round(k * 0.9)})`;
};

export default {
  titulo: 'Luz y claroscuro',
  curso: '1.º y 2.º',
  texto: 'Mueve la luz y mira cómo se modela el volumen.',
  simulador: true,
  cursos: {
    1: [
      'El volumen se dibuja con luz y sombra. En una esfera se ven cinco zonas: el brillo, la luz, el medio tono, la sombra propia y, en su borde, un reflejo que viene del suelo. Fuera está la sombra proyectada.',
      'La luz lateral modela mucho. La frontal aplana. El contraluz deja la silueta. La que viene de abajo resulta inquietante.',
      'Una luz dura, pequeña o lejana, da bordes de sombra marcados. Una difusa, como la de un día nublado, los deshace.',
    ],
    2: [
      'Leonardo usó el «sfumato»: pasos de tono tan suaves que no se ve la línea. Caravaggio, el tenebrismo: fondo oscuro y un foco lateral muy duro.',
      'La clave es el conjunto de tonos: clave alta si domina lo claro, baja si domina lo oscuro. El contraste es la diferencia entre el más claro y el más oscuro.',
      'La luz también cuenta: guía la mirada, separa la figura del fondo y da ambiente.',
    ],
    mas1: [['Entorna los ojos', 'Es el truco de siempre para ver las manchas de luz y olvidar los detalles.']],
    mas2: [
      [
        'Luz Rembrandt',
        'En fotografía se llama así a la que deja un triángulo de luz en la mejilla del lado oscuro: unos 45° de lado y 45° de altura.',
      ],
      ['Artemisia Gentileschi', 'Aprendió el claroscuro de Caravaggio y lo llevó a escenas de una fuerza enorme.'],
    ],
  },
  lab: {
    pestana: 'El foco',
    inicio: { a: 0, h: 50, d: 50, m: 45 },
    muestra: { a: -55, h: 40, d: 80, m: 12 },
    mandos: [
      ['a', 'Posición (0, de frente)', -180, 180, 5, '°'],
      ['h', 'Altura', 10, 85, 5, '°'],
      ['d', 'Dureza', 0, 100, 5, '%'],
      ['m', 'Luz del ambiente', 0, 100, 5, '%'],
    ],
    calcula(E) {
      const a = (E.a * Math.PI) / 180,
        h = (E.h * Math.PI) / 180,
        L = [Math.cos(h) * Math.sin(a), Math.sin(h), Math.cos(h) * Math.cos(a)],
        am = 0.04 + (E.m / 100) * 0.5,
        b = Math.abs(E.a);
      return {
        Lu: L,
        am,
        con: (am + 0.9) / am,
        dir: E.h > 72 ? 'cenital' : b < 25 ? 'frontal' : b > 140 ? 'contraluz' : 'lateral',
        luz: n => {
          const c = n[0] * L[0] + n[1] * L[1] + n[2] * L[2],
            s = (1 - E.d / 100) * 0.55,
            v = Math.max(0, (c + s) / (1 + s));
          return am + v * (0.98 - am) + Math.max(0, -n[1]) * 0.07;
        },
      };
    },
    etiqueta: s => `Luz ${s.dir}, contraste de ${numero(s.con, 0)} a 1`,
    dibuja(s) {
      const L = s.Lu,
        r = 118,
        cx = 270,
        cy = 262,
        N = 42,
        p = (2 * r) / N,
        z = Math.min(4, 1 / L[1]),
        sx = -L[0] * z,
        sz = -L[2] * z,
        bl = Math.round((1 - s.d / 100) * 14) + 1,
        so = 0.75 - s.am * 0.9,
        sue = s.am + L[1] * (0.8 - s.am * 0.5),
        fo = gr(s.am * 0.8 + 0.03);
      let e = '';
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          const x = ((i + 0.5) / N) * 2 - 1,
            y = 1 - ((j + 0.5) / N) * 2,
            q = x * x + y * y;
          if (q > 1.13) continue;
          const n = q >= 1 ? [x / Math.sqrt(q), y / Math.sqrt(q), 0] : [x, y, Math.sqrt(1 - q)];
          const H = [L[0], L[1], L[2] + 1],
            mh = Math.hypot(...H),
            sp = Math.max(0, (n[0] * H[0] + n[1] * H[1] + n[2] * H[2]) / mh) ** 40 * 0.3 * (s.d / 100);
          e += rect(
            (cx - r + i * p).toFixed(1),
            (cy - r + j * p).toFixed(1),
            (p + 1.4).toFixed(1),
            (p + 1.4).toFixed(1),
            gr(s.luz(n) + sp),
          );
        }
      const q = 0.707,
        c = 655,
        b = 372,
        w = 96,
        t = 150,
        sc = [
          [c - w, b - 24],
          [c, b + 14],
          [c + w, b - 24],
          [c, b - 62],
        ],
        pj = ([x, y]) => [x + sx * t * 0.75, y + sz * t * 0.3];
      const cas = [...sc, ...sc.map(pj)].sort((A, B) => A[0] - B[0] || A[1] - B[1]),
        cr = (o, A, B) => (A[0] - o[0]) * (B[1] - o[1]) - (A[1] - o[1]) * (B[0] - o[0]),
        me = P => {
          const u = [];
          for (const v of P) {
            while (u.length > 1 && cr(u.at(-2), u.at(-1), v) <= 0) u.pop();
            u.push(v);
          }
          return u.slice(0, -1);
        },
        som = [...me(cas), ...me([...cas].reverse())];
      const X = 830 + 74 * Math.sin((s.a * Math.PI) / 180),
        Yy = 92 + 40 * Math.cos((s.a * Math.PI) / 180);
      return (
        `<defs><clipPath id="cle"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><filter id="clb${bl}" x="-60%" y="-120%" width="220%" height="340%"><feGaussianBlur stdDeviation="${bl}"/></filter></defs>` +
        rect(0, 0, 960, 480, fo) +
        rect(0, 300, 960, 180, gr(sue)) +
        `<g filter="url(#clb${bl})">${Array.from({ length: 8 }, (_, i) => elipse(cx + (sx * r * 0.85 * i) / 7, 374 + (sz * r * 0.32 * i) / 7, r * 0.8, 26, '#0c0a09')).join('')}${poli(som, '#0c0a09')}</g>`.replace(
          '<g ',
          `<g opacity="${so.toFixed(2)}" `,
        ) +
        `<g clip-path="url(#cle)">${e}</g>` +
        poli(
          [
            [c - w, b - 24],
            [c, b + 14],
            [c, b + 14 - t],
            [c - w, b - 24 - t],
          ],
          gr(s.luz([-q, 0, q])),
        ) +
        poli(
          [
            [c, b + 14],
            [c + w, b - 24],
            [c + w, b - 24 - t],
            [c, b + 14 - t],
          ],
          gr(s.luz([q, 0, q])),
        ) +
        poli(
          sc.map(([x, y]) => [x, y - t]),
          gr(s.luz([0, 1, 0])),
        ) +
        rect(738, 22, 190, 140, '#0f172a', { r: 8, op: 0.85 }) +
        circ(830, 92, 11, '#94a3b8') +
        circ(X, Yy, 12, '#fde047') +
        segmento(X, Yy, 830 + (X - 830) * 0.25, 92 + (Yy - 92) * 0.25, '#fde047', 3) +
        texto('tú', 830, 155, 16, '#cbd5e1') +
        serie(9, i => rect(300 + i * 40, 438, 40, 26, gr(s.am + ((0.98 - s.am) * i) / 8)))
      );
    },
    nota: 'Arriba, el foco visto desde el techo. Abajo, los tonos que hay ahora mismo en la escena. Se simplifican los reflejos entre objetos.',
    panel: s => ({
      lema:
        s.con > 9 && s.d >= 65 && s.dir === 'lateral'
          ? 'Tenebrismo'
          : s.d <= 25 && s.con < 4
            ? 'Luz envolvente, cercana al sfumato'
            : `Luz ${s.dir}`,
      datos: [
        ['Contraste', `${numero(s.con, 1)} a 1`],
        ['Clave', s.m > 60 ? 'alta' : s.m < 25 ? 'baja' : 'media'],
        ['Bordes de sombra', s.d > 65 ? 'duros' : s.d < 35 ? 'difusos' : 'intermedios'],
      ],
    }),
    misiones: [
      [
        'Ilumina como Caravaggio: luz lateral dura y mucho contraste.',
        'Lleva el foco a un lado y apaga el ambiente.',
        'La oscuridad borra lo que no importa.',
        s => s.con > 9 && s.d >= 65 && s.dir === 'lateral',
      ],
      [
        'Busca una luz suave, como la de Leonardo.',
        'Ni dura ni con sombras muy negras.',
        'Los contornos se deshacen: sfumato quiere decir «esfumado».',
        s => s.d <= 25 && s.con < 4,
      ],
      [
        'Pon los objetos a contraluz y con poco ambiente.',
        'El foco, detrás de ellos.',
        'Queda la silueta, y las sombras vienen hacia ti.',
        s => s.dir === 'contraluz' && s.m <= 25,
      ],
      [
        'Coloca la luz Rembrandt: 45° de lado y 45° de altura.',
        'A la izquierda o a la derecha.',
        'Es la luz de estudio clásica: modela sin esconder nada.',
        s => Math.abs(s.a) === 45 && s.h === 45,
      ],
    ],
  },
};
