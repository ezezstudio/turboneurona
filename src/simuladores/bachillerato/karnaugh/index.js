import { TINTA, GRIS, AZUL, VERDE, ROJO, NARANJA, MORADO, rect, texto, serie } from '../../../motor/trazos.js';

const G3 = [0, 1, 3, 2],
  IM = {};
const NOM = n => 'ABCD'.slice(0, n),
  imp = (n, on) => {
    let L = on.map(m => [m, 0]),
      P = [];
    while (L.length) {
      const nx = [],
        us = new Set();
      for (let i = 0; i < L.length; i++)
        for (let j = i + 1; j < L.length; j++)
          if (L[i][1] === L[j][1]) {
            const d = L[i][0] ^ L[j][0];
            if (d && !(d & (d - 1))) {
              us.add(i);
              us.add(j);
              const q = [L[i][0] & ~d, L[i][1] | d];
              if (!nx.some(k => k[0] === q[0] && k[1] === q[1])) nx.push(q);
            }
          }
      L.forEach((q, i) => {
        if (!us.has(i)) P.push(q);
      });
      L = nx;
    }
    return P;
  };
const cub = (q, m) => (m & ~q[1]) === (q[0] & ~q[1]),
  lit = (q, n) => {
    let c = 0;
    for (let i = 0; i < n; i++) if (!((q[1] >> i) & 1)) c++;
    return c;
  };
const mini = (n, on) => {
  const k = `${n}/${on.join()}`;
  if (IM[k]) return IM[k];
  const P = imp(n, on);
  let best = null;
  const go = (r, el) => {
    if (best && el.length >= best.length + 1) return;
    if (!r.length) {
      const c = el.length * 10 + el.reduce((a, q) => a + lit(q, n), 0);
      if (!best || c < best.c) {
        best = [...el];
        best.c = c;
      }
      return;
    }
    for (const q of P)
      if (cub(q, r[0]))
        go(
          r.filter(m => !cub(q, m)),
          [...el, q],
        );
  };
  go(on, []);
  return (IM[k] = best ?? []);
};
const esc = (q, n) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const b = n - 1 - i;
    if (!((q[1] >> b) & 1)) s += NOM(n)[i] + ((q[0] >> b) & 1 ? '' : '\u0305');
  }
  return s || '1';
};
const OB = [null, [1, 3, 5, 7, 6], [0, 2, 8, 10], [3, 5, 6, 7]];

export default {
  titulo: 'Simplificar con Karnaugh',
  curso: '1.º y 2.º',
  texto: 'Llena el mapa y encuentra la función más corta.',
  cursos: {
    1: [
      'Una función lógica dice qué salida da cada combinación de entradas. Se puede escribir como una suma de productos: AB + C̄ quiere decir «A y B, o no C».',
      'El mapa de Karnaugh es la tabla de verdad colocada de forma que las casillas vecinas solo se diferencian en una variable. Si agrupas unos vecinos, esa variable desaparece.',
      'Los grupos tienen que ser de 1, 2, 4, 8… casillas, rectangulares y lo más grandes posible. Los bordes del mapa también son vecinos.',
    ],
    2: [
      'Con menos términos hacen falta menos puertas: el circuito es más barato, gasta menos y falla menos. Las leyes de De Morgan permiten hacerlo solo con puertas NAND.',
      'Se trabaja con el mismo método para tres y cuatro variables. Un mismo mapa puede tener más de una solución mínima.',
    ],
    mas1: [['El orden raro', 'Las columnas van 00, 01, 11, 10. Es el código Gray: de una a otra cambia un solo bit.']],
    mas2: [
      [
        'Más de cinco variables',
        'A mano ya no se puede. Los ordenadores usan otros métodos, como el de Quine-McCluskey, que es el que hace este simulador.',
      ],
    ],
  },
  lab: {
    pestana: 'El mapa',
    inicio: { n: 3, u: [], r: 0 },
    muestra: { n: 4, u: [0, 2, 8, 10, 5, 7, 13, 15] },
    titular: {
      id: 'n',
      nombre: 'Variables',
      opciones: [
        [3, 'Tres'],
        [4, 'Cuatro'],
      ],
    },
    mandos: [
      {
        boton: 'Borrar el mapa',
        icono: 'pi pi-trash',
        hace: E => {
          E.u = [];
        },
      },
      {
        boton: 'Otra función al azar',
        icono: 'pi pi-refresh',
        hace: E => {
          E.u = Array.from({ length: 2 ** E.n }, (_, i) => i).filter(() => Math.random() < 0.45);
        },
      },
      {
        boton: 'Cambiar ceros por unos',
        icono: 'pi pi-sync',
        hace: E => {
          E.u = Array.from({ length: 2 ** E.n }, (_, i) => i).filter(i => !E.u.includes(i));
        },
      },
    ],
    pulsa(E, x, y) {
      const c = Math.floor((x - 130) / 90),
        f = Math.floor((y - 90) / 90),
        F = E.n === 3 ? 2 : 4;
      if (c < 0 || c > 3 || f < 0 || f >= F) return;
      const m = (E.n === 3 ? f : G3[f]) * 4 + G3[c];
      E.u = E.u.includes(m) ? E.u.filter(q => q !== m) : [...E.u, m].sort((a, b) => a - b);
    },
    calcula(E) {
      const u = E.u.filter(m => m < 2 ** E.n),
        g = mini(E.n, u);
      return {
        on: u,
        g,
        ex: !u.length ? '0' : g.map(q => esc(q, E.n)).join(' + '),
        li: g.reduce((a, q) => a + lit(q, E.n), 0),
        key: u.join(),
      };
    },
    etiqueta: s => `Mapa con ${s.on.length} unos. Función mínima de ${s.g.length} términos`,
    dibuja(s) {
      const F = s.n === 3 ? 2 : 4,
        C = [ROJO, AZUL, VERDE, NARANJA, MORADO, '#0891b2', '#db2777', '#65a30d'],
        en = (f, c) => (s.n === 3 ? f : G3[f]) * 4 + G3[c];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(s.n === 3 ? 'BC' : 'CD', 310, 40, 26, AZUL) +
        texto(s.n === 3 ? 'A' : 'AB', 56, 74, 26, AZUL) +
        ['00', '01', '11', '10'].map((t, c) => texto(t, 175 + c * 90, 76, 24, GRIS)).join('') +
        serie(
          F,
          f =>
            texto(s.n === 3 ? f : ['00', '01', '11', '10'][f], 100, 144 + f * 90, 24, GRIS) +
            serie(4, c => {
              const m = en(f, c),
                on = s.on.includes(m),
                gs = s.g.map((q, i) => (cub(q, m) ? i : -1)).filter(i => i >= 0);
              return (
                rect(130 + c * 90, 90 + f * 90, 88, 88, on ? '#fff' : '#e2e8f0', { trazo: '#94a3b8', r: 6 }) +
                gs
                  .map((i, k) =>
                    rect(136 + c * 90 + k * 6, 96 + f * 90 + k * 6, 76 - k * 12, 76 - k * 12, 'none', {
                      trazo: C[i % 8],
                      g: 4,
                      r: 8,
                    }),
                  )
                  .join('') +
                texto(on ? 1 : 0, 174 + c * 90, 146 + f * 90, 34, on ? TINTA : '#94a3b8')
              );
            }),
        ) +
        texto('Función más corta', 730, 90, 24, GRIS) +
        (s.on.length
          ? s.g
              .map((q, i) => texto(esc(q, s.n) + (i < s.g.length - 1 ? '  +' : ''), 730, 140 + i * 42, 34, C[i % 8]))
              .join('')
          : texto('0', 730, 150, 44))
      );
    },
    nota: 'Toca una casilla para cambiar el 0 por un 1. Los marcos del mismo color forman un grupo. Una raya encima quiere decir «no».',
    panel: s => ({
      lema: `F = ${s.ex}`,
      datos: [
        ['Unos', s.on.length],
        ['Términos', s.g.length],
        ['Letras en total', s.li],
      ],
      texto: s.on.length ? `Sin simplificar harían falta ${s.on.length} términos de ${s.n} letras.` : '',
    }),
    misiones: [
      [
        'Con tres variables, dibuja un mapa cuya función sea solo una letra.',
        'Un grupo de cuatro casillas.',
        'Dos de las tres variables no importan.',
        s => s.n === 3 && s.g.length === 1 && s.li === 1,
      ],
      [
        'Escribe la función «mayoría»: vale 1 si dos o más de las tres entradas son 1.',
        'Son cuatro casillas: 011, 101, 110 y 111.',
        'AB + AC + BC. Se usa en sistemas de seguridad con tres sensores.',
        s => s.n === 3 && s.key === '3,5,6,7',
      ],
      [
        'Con cuatro variables, agrupa las cuatro esquinas.',
        'Pon un 1 en cada esquina y nada más.',
        'Los bordes son vecinos: queda B̄D̄.',
        s => s.n === 4 && s.key === '0,2,8,10',
      ],
      [
        'Encuentra el mapa peor de todos con tres variables: cuatro unos y ningún grupo.',
        'Que no haya dos unos vecinos, como en un tablero de ajedrez.',
        'Es la función «impar» (XOR). No se simplifica.',
        s => s.n === 3 && s.on.length === 4 && s.li === 12,
      ],
    ],
  },
};
