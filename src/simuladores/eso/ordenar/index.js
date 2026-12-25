import { VERDE, ROJO, NARANJA, rect, texto } from '../../../motor/trazos.js';

const L = {
  mez: [5, 2, 8, 1, 9, 4, 7, 3, 6, 10],
  rev: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
  casi: [1, 2, 3, 5, 4, 6, 7, 8, 9, 10],
};
const PASOS = {
  bur: l => {
    const a = [...l],
      p = [];
    for (let i = a.length; i > 1; i--) {
      let c = false;
      for (let j = 0; j < i - 1; j++) {
        const m = a[j] > a[j + 1];
        if (m) [a[j], a[j + 1]] = [a[j + 1], a[j]];
        c ||= m;
        p.push([[...a], j, j + 1, m]);
      }
      if (!c) break;
    }
    return p;
  },
  sel: l => {
    const a = [...l],
      p = [];
    for (let i = 0; i < a.length - 1; i++) {
      let k = i;
      for (let j = i + 1; j < a.length; j++) {
        if (a[j] < a[k]) k = j;
        p.push([[...a], k, j, false]);
      }
      if (k !== i) {
        [a[i], a[k]] = [a[k], a[i]];
        p[p.length - 1] = [[...a], i, k, true];
      }
    }
    return p;
  },
  ins: l => {
    const a = [...l],
      p = [];
    for (let i = 1; i < a.length; i++)
      for (let j = i; j > 0; j--) {
        const m = a[j - 1] > a[j];
        if (m) [a[j], a[j - 1]] = [a[j - 1], a[j]];
        p.push([[...a], j - 1, j, m]);
        if (!m) break;
      }
    return p;
  },
};

export default {
  titulo: 'Algoritmos de ordenación',
  curso: '1.º a 4.º',
  texto: 'Mira ordenar una lista paso a paso y cuenta las comparaciones.',
  cursos: {
    1: [
      'Un algoritmo es una serie de pasos claros que resuelve un problema. Ordenar es uno de los más estudiados.',
      'El método de la burbuja compara cada número con su vecino y los cambia si están al revés. Los grandes van subiendo como burbujas.',
    ],
    2: [
      'La selección busca el más pequeño y lo pone el primero; luego, el siguiente. La inserción coloca cada número en su sitio, como quien ordena cartas en la mano.',
    ],
    3: [
      'Dos algoritmos pueden dar el mismo resultado con un esfuerzo muy distinto. Se compara contando operaciones, no segundos: así no depende de la máquina.',
    ],
    4: [
      'Con n números, la selección hace siempre n·(n − 1) : 2 comparaciones. Con el doble de números, cuatro veces más: es de orden n².',
      'Hay métodos mejores, de orden n·log n. Para un millón de datos, la diferencia es de segundos a días.',
    ],
    mas4: [
      [
        'Buscar es más fácil si hay orden',
        'En una lista ordenada de un millón, la búsqueda binaria encuentra un dato en 20 pasos: cada vez descarta la mitad.',
      ],
    ],
  },
  lab: {
    pestana: 'El algoritmo',
    inicio: { a: 'bur', l: 'mez', i: 0, va: false, t: 0 },
    muestra: { i: 14 },
    titular: {
      id: 'a',
      nombre: 'Método',
      opciones: [
        ['bur', 'Burbuja'],
        ['sel', 'Selección'],
        ['ins', 'Inserción'],
      ],
    },
    mandos: [
      {
        id: 'l',
        nombre: 'Lista de partida',
        opciones: [
          ['mez', 'Mezclada'],
          ['rev', 'Al revés'],
          ['casi', 'Casi ordenada'],
        ],
      },
      {
        boton: 'Un paso',
        icono: 'pi pi-arrow-right',
        no: s => s.fin,
        hace: E => {
          E.va = false;
          E.i++;
        },
      },
      {
        boton: s => (s.va ? 'Pausa' : 'Ordenar'),
        icono: 'pi pi-play',
        principal: true,
        no: s => s.fin,
        hace: E => {
          E.va = !E.va;
        },
      },
      {
        boton: 'Repetir',
        icono: 'pi pi-refresh',
        hace: E => {
          E.i = 0;
          E.va = false;
        },
      },
    ],
    anima(E, dt) {
      const k = E.a + E.l;
      if (E.k !== k) {
        if (E.k) {
          E.i = 0;
          E.va = false;
        }
        E.k = k;
      }
      if (!E.va) return;
      E.t += dt;
      if (E.t > 0.22) {
        E.t = 0;
        if (E.i < PASOS[E.a](L[E.l]).length) E.i++;
        else E.va = false;
      }
    },
    calcula(E) {
      const p = PASOS[E.a](L[E.l]),
        i = Math.min(E.i, p.length);
      return {
        n: i,
        tot: p.length,
        fin: i === p.length,
        x: i ? p[i - 1] : [L[E.l], -1, -1, false],
        cam: p.slice(0, i).filter(q => q[3]).length,
      };
    },
    etiqueta: s => `Lista ${s.x[0].join(', ')} después de ${s.n} comparaciones`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      s.x[0]
        .map((v, i) => {
          const x = 60 + i * 85,
            h = v * 31,
            c = s.fin ? VERDE : i === s.x[1] || i === s.x[2] ? (s.x[3] ? ROJO : NARANJA) : '#7dd3fc';
          return rect(x, 400 - h, 72, h, c, { r: 5 }) + texto(v, x + 36, 438, 28);
        })
        .join('') +
      texto(
        s.fin ? `Ordenada con ${s.n} comparaciones` : s.x[3] ? 'Se cambian' : s.n ? 'Se comparan' : 'Pulsa «Ordenar»',
        480,
        50,
        28,
        s.fin ? VERDE : s.x[3] ? ROJO : NARANJA,
      ),
    panel: s => ({
      cifra: ['Comparaciones', s.n],
      datos: [
        ['Cambios', s.cam],
        ['Para acabar', s.tot],
      ],
      texto: {
        bur: 'Compara vecinos y empuja el mayor hacia el final. Si en una pasada no hay cambios, termina.',
        sel: 'Busca el menor de lo que queda y lo pone delante.',
        ins: 'Mete cada número en su sitio entre los ya ordenados.',
      }[s.a],
    }),
    misiones: [
      [
        'Ordena la lista mezclada con la burbuja.',
        'Pulsa «Ordenar» y mira cómo sube el 10.',
        'Después de la primera pasada, el mayor ya está en su sitio.',
        s => s.a === 'bur' && s.l === 'mez' && s.fin,
      ],
      [
        'Ordena la lista que está al revés con la inserción.',
        'Es su peor caso.',
        '45 comparaciones: cada número tiene que recorrer toda la lista.',
        s => s.a === 'ins' && s.l === 'rev' && s.fin,
      ],
      [
        'Encuentra un método y una lista que se ordenen con menos de 15 comparaciones.',
        'Prueba con la lista casi ordenada.',
        'La inserción aprovecha el orden que ya hay.',
        s => s.fin && s.tot < 15,
      ],
      [
        'Encuentra el método que tarda lo mismo con cualquier lista y termina dos veces más tarde que otros con la casi ordenada.',
        '¿Cuál no se da cuenta de que ya está ordenada?',
        'La selección compara siempre todo: 45.',
        s => s.a === 'sel' && s.l === 'casi' && s.fin,
      ],
    ],
  },
};
