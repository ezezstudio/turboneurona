/* Los que escriben ∞ a propósito */
export const INFINITO = ['bachillerato/limites', 'bachillerato/normal', 'bachillerato/lentes'];
/* Misiones con una sola solución, difícil de encontrar al azar: [misión, estado que la resuelve] */
export const SOLUCION = {
  'bachillerato/traccion': [[4, { s: 200, e: 15 }]],
  'bachillerato/pcr': [
    [3, { n: 35, a: 95, h: 55, x: 72, t: 60, v: 2 }],
    [4, { n: 35, a: 95, h: 46, x: 72, t: 60 }],
  ],
  'bachillerato/reticula': [[4, { ix: 0, iy: 0, iw: 1, tx: 0, ty: 2, tw: 6, xx: 0, xy: 7, xw: 5 }]],
  'bachillerato/entrenamiento': [[2, { s1: 0, s2: 0, s3: 0, s4: 0 }]],
  'bachillerato/evolucion': [
    [3, { ya: ['fi'] }],
    [4, { ya: ['oc'] }],
    [5, { ya: ['fi', 'oc', 'vi', 'te', 'an'] }],
  ],
  'bachillerato/contrato': [
    [1, { r: 'bu', y: Array(10).fill(1), o: Array(10).fill(0) }],
    [2, { r: 'ma', y: Array(10).fill(1), o: Array(10).fill(1) }],
    [3, { r: 'oj', y: Array(10).fill(0), o: Array(10).fill(0) }],
    [4, { r: 'bu', l: 1, y: Array(10).fill(1), o: Array(10).fill(0) }],
  ],
  'bachillerato/carnot': [
    [3, { q: 'bo', c: 21, f: 7, r: 25 }],
    [4, { q: 'bo', c: 21, f: -10 }],
  ],
  'bachillerato/tangencias': [[4, { r: 100, x: 343, y: 320 }]],
  'bachillerato/karnaugh': [[3, { n: 4, u: [0, 2, 8, 10] }]],
  'bachillerato/induccion': [[3, { f: 50, B: 0.5, S: 200, N: 103 }]],
  'bachillerato/relatividad': [
    [1, { v: 86.6 }],
    [2, { v: 0.1 }],
    [3, { d: 40, v: 98 }],
    [4, { d: 600, v: 99.9 }],
  ],
  'primaria/viaje-1492': [[5, { vuelta: true }]],
  'primaria/ingles-personajes': [[4, { hallados: 3 }]],
  'eso/vistas': [
    [
      1,
      {
        q: 0,
        h: [
          [2, 1, 1],
          [1, 0, 0],
          [1, 0, 0],
        ],
      },
    ],
    [
      2,
      {
        q: 1,
        h: [
          [1, 3, 1],
          [1, 1, 1],
          [0, 1, 0],
        ],
      },
    ],
    [
      3,
      {
        q: 2,
        h: [
          [3, 0, 0],
          [2, 0, 0],
          [1, 1, 1],
        ],
      },
    ],
    [
      4,
      {
        h: [
          [3, 3, 3],
          [3, 3, 3],
          [3, 3, 3],
        ],
      },
    ],
  ],
  'eso/tortuga': [[4, { m: 12, h: 30, n: 4, g: 90 }]],
  'bachillerato/campo-electrico': [[3, { a: 4, b: 1, d: 6, x: 1, y: 0 }]],
  'bachillerato/gases-ideales': [
    [1, { a: 1, b: 0, V: 22.4, T: 273 }],
    [2, { a: 0.8, b: 0.2, V: 24.6, T: 300 }],
  ],
  'bachillerato/tiro': [[3, { a: 0, h: 20, v: 15, d: 30 }]],
  'bachillerato/kepler': [
    [1, { h: 400, v: 7.67 }],
    [4, { h: 35800, v: 3.07 }],
  ],
  'bachillerato/circular': [[2, { v: 90, R: 100, f: 'moj', b: 6 }]],
  'bachillerato/normal': [[3, { m: 170, s: 3, a: 165, b: 175 }]],
  'bachillerato/binomial': [
    [2, { n: 20, p: 25, a: 10, b: 20 }],
    [3, { n: 40, p: 10, a: 1, b: 40 }],
  ],
  'bachillerato/complejos': [[4, { o: 'r', n: 4, a: 1, b: 0 }]],
  'bachillerato/grafos': [[4, { r: [...'EBACBDCFDEF'] }]],
  'eso/pulso': [
    [2, { v: 9, z: 300, p: 146 }],
    [4, { ed: 60, v: 9, t: 200, p: 120, va: true }],
  ],
  'eso/paquetes': [[4, { cor: { ez: true, fz: true } }]],
  'eso/crac': [
    [3, { m: 8, ent: 6, p: 3, acc: 4000 / 216, deu: 3000, liq: 0 }],
    [4, { m: 14, ent: 6, p: 0, acc: 1000 / 216, deu: 0, liq: 0 }],
  ],
  'eso/ordenar': [[2, { a: 'ins', l: 'rev', i: 99 }]],
  'eso/paquetes': [[3, { cor: { ac: true, bd: true } }]],
  'eso/ecuaciones': [
    [1, { a: 1, b: 0, c: 0, d: 4 }],
    [2, { a: 1, b: 0, c: 0, d: 4, pasos: 2 }],
    ...[1, 2, 3].map(q => [q + 2, { q, a: 1, b: 0, c: 0, d: 4 }]),
  ],
  'eso/dispersion': [
    [2, { d: Array(9).fill(5) }],
    [3, { d: [0, 0, 0, 0, 10, 10, 10, 10, 10] }],
    [4, { d: [5, 6, 6, 6, 6, 6, 6, 6, 7] }],
  ],
  'eso/correlacion': [[3, { q: 'azar', de: 'azar', p: [1, 2, 3, 4, 5, 6, 7, 8].map(v => [v, v]) }]],
  'eso/pendulo': [
    [
      4,
      {
        tabla: [
          { l: 50, m: 200, a: 20, g: '9.8', T: 1.43 },
          { l: 200, m: 200, a: 20, g: '9.8', T: 2.86 },
        ],
      },
    ],
  ],
  'eso/epicentro': [
    [2, { a: 255, b: 260, c: 215 }],
    [3, { caso: 1, a: 275, b: 470, c: 145 }],
    [4, { caso: 2, a: 120, b: 295, c: 425 }],
  ],
  'eso/mendel': [[3, { p: 'Aa', m: 'Aa', de: 'AaAa', h: { AA: 50, Aa: 100, aa: 50 } }]],
  'primaria/melodia': [
    [3, { n: [0, 1, 2, 3, 4, 5, 6, 7] }],
    [4, { n: [0, 1, 2, 1, 0, -1, -1, -1] }],
  ],
  'primaria/barrio': [[4, { x: 5, y: 0, visto: 'biblio cole' }]],
  'primaria/monedas': [
    [2, { cosa: 'zumo', pago: [100, 20, 10, 5] }],
    [3, { cosa: 'cuento', pago: [200, 200, 200, 100, 50, 20, 10] }],
  ],
  'primaria/romanos': [
    [1, { t: 'XXVII' }],
    [2, { t: 'XIV' }],
    [3, { t: 'XXI' }],
    [4, { t: 'XLIX' }],
    [5, { t: 'MCDXCII' }],
  ],
  'eso/compases': [
    [2, { c: '34', visto68: true, reloj: 0 }],
    [5, { ok: 3 }],
  ],
  'eso/formas-musicales': [
    [1, { p: [...'ABA'], oida: 'ABA' }],
    [2, { p: [...'ABACA'] }],
    [3, { p: [...'Aae'] }],
  ],
};
