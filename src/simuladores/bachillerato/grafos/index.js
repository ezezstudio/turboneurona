import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, linea, texto } from '../../../motor/trazos.js';

const N = { A: [90, 240], B: [260, 90], C: [260, 390], D: [450, 240], E: [620, 90], F: [620, 390] },
  AR = [
    ['A', 'B', 4],
    ['A', 'C', 2],
    ['B', 'C', 5],
    ['B', 'D', 6],
    ['C', 'D', 8],
    ['B', 'E', 10],
    ['C', 'F', 12],
    ['D', 'E', 3],
    ['D', 'F', 2],
    ['E', 'F', 7],
  ];
const w = (a, b) => AR.find(r => (r[0] === a && r[1] === b) || (r[0] === b && r[1] === a))?.[2],
  id = (a, b) => [a, b].sort().join('');

export default {
  titulo: 'Grafos y caminos',
  curso: '1.º',
  texto: 'Busca el camino más corto y el recorrido que pasa por todo.',
  cursos: {
    1: [
      'Un grafo son puntos, los vértices, unidos por líneas, las aristas. Si cada arista tiene un número, es un grafo ponderado: distancias, tiempos o precios.',
      'El camino mínimo se encuentra con el algoritmo de Dijkstra: en cada paso se elige el vértice sin visitar más cercano a la salida y se actualizan las distancias de sus vecinos.',
      'Un camino euleriano pasa por todas las aristas una sola vez. Existe si el grafo es conexo y tiene cero o dos vértices de grado impar. El hamiltoniano pasa por todos los vértices una vez.',
    ],
    mas1: [
      [
        'Los puentes de Königsberg',
        'En 1736, Euler demostró que no se podía dar un paseo cruzando una vez cada uno de los siete puentes de la ciudad. Así nació la teoría de grafos.',
      ],
      [
        'La matriz de adyacencia',
        'Un grafo se guarda como una matriz con un 1 si dos vértices están unidos. Sus potencias cuentan caminos.',
      ],
      [
        'El viajante',
        'Encontrar la ruta más corta que visita n ciudades es dificilísimo: con 20 hay más de 10¹⁶ posibles.',
      ],
    ],
  },
  lab: {
    pestana: 'El recorrido',
    inicio: { r: ['A'] },
    muestra: { r: ['A', 'B', 'D', 'F'] },
    mandos: [
      ...Object.keys(N).map(k => ({
        boton: `Ir a ${k}`,
        icono: 'pi pi-arrow-right',
        no: s => !w(s.r.at(-1), k),
        hace: E => {
          if (w(E.r.at(-1), k)) E.r = [...E.r, k];
        },
      })),
      {
        boton: 'Deshacer',
        icono: 'pi pi-arrow-left',
        no: s => s.r.length < 2,
        hace: E => {
          E.r = E.r.slice(0, -1);
        },
      },
      {
        boton: s => `Salir de ${'BCDEFA'['ABCDEF'.indexOf(s.r[0])]}`,
        icono: 'pi pi-refresh',
        hace: E => {
          E.r = ['BCDEFA'['ABCDEF'.indexOf(E.r[0])]];
        },
      },
    ],
    pulsa(E, x, y) {
      const k = Object.keys(N).find(q => Math.hypot(N[q][0] - x, N[q][1] - y) < 40);
      if (k && w(E.r.at(-1), k)) E.r = [...E.r, k];
    },
    calcula(E) {
      const a = E.r.slice(1).map((k, i) => id(E.r[i], k));
      return {
        a,
        t: E.r.slice(1).reduce((s, k, i) => s + w(E.r[i], k), 0),
        rep: new Set(a).size < a.length,
        ar: new Set(a).size,
        ve: new Set(E.r).size,
      };
    },
    etiqueta: s => `Recorrido ${s.r.join(', ')}: ${s.t}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      AR.map(([a, b, c]) => {
        const u = s.a.filter(q => q === id(a, b)).length,
          m = [(N[a][0] + N[b][0]) / 2, (N[a][1] + N[b][1]) / 2];
        return (
          linea([N[a], N[b]], u > 1 ? ROJO : u ? VERDE : '#94a3b8', u ? 10 : 5) +
          circ(m[0], m[1], 19, '#fff', { trazo: '#cbd5e1' }) +
          texto(c, m[0], m[1] + 8, 22)
        );
      }).join('') +
      Object.entries(N)
        .map(
          ([k, [x, y]]) =>
            circ(x, y, 32, k === s.r.at(-1) ? NARANJA : s.r.includes(k) ? VERDE : '#fff', { trazo: TINTA, g: 4 }) +
            texto(k, x, y + 9, 27, s.r.includes(k) ? '#fff' : TINTA),
        )
        .join('') +
      texto('Recorrido', 810, 90, 23, GRIS) +
      (s.r.length > 9
        ? texto(s.r.slice(0, 9).join(' '), 810, 126, 22) + texto(s.r.slice(9, 20).join(' '), 810, 156, 22)
        : texto(s.r.join(' '), 810, 126, 24)) +
      texto('Longitud', 810, 220, 23, GRIS) +
      texto(s.t, 810, 272, 50, AZUL) +
      texto(`Aristas: ${s.ar} de 10`, 810, 350, 23) +
      texto(`Vértices: ${s.ve} de 6`, 810, 384, 23) +
      (s.rep ? texto('has repetido una arista', 810, 430, 20, ROJO) : ''),
    nota: 'Toca un vértice vecino para avanzar. Los números son kilómetros.',
    panel: s => ({
      cifra: ['Longitud', `${s.t} km`],
      datos: [
        ['Vértices de grado impar', 'A no; B, C y D no; E y F sí'],
        ['Aristas usadas', `${s.ar} de 10`],
      ],
    }),
    misiones: [
      [
        'Encuentra el camino más corto de A a F.',
        'No es el que tiene menos aristas. Compara pasando por B y por C.',
        'A, C, D, F o A, B, D, F: 12 kilómetros los dos.',
        s => s.r[0] === 'A' && s.r.at(-1) === 'F' && s.t === 12,
      ],
      [
        'Encuentra el más corto de A a E.',
        'Pasa por D.',
        '13 kilómetros: el directo desde B son 14.',
        s => s.r[0] === 'A' && s.r.at(-1) === 'E' && s.t === 13,
      ],
      [
        'Visita los seis vértices sin repetir ninguno.',
        'Es un camino hamiltoniano.',
        'Hay varios. Por ejemplo, A, B, C, D, E, F.',
        s => s.ve === 6 && s.r.length === 6,
      ],
      [
        'Recorre las diez aristas sin repetir ninguna.',
        'Hay justo dos vértices con un número impar de aristas. Sal de uno de ellos.',
        'Sales de E y acabas en F, o al revés. Lo demostró Euler.',
        s => s.ar === 10 && s.a.length === 10,
      ],
    ],
  },
};
