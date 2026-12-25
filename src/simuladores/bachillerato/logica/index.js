import { GRIS, AZUL, VERDE, ROJO, rect, texto } from '../../../motor/trazos.js';

const OP = {
    y: ['y (∧)', '∧', (a, b) => a && b],
    o: ['o (∨)', '∨', (a, b) => a || b],
    s: ['si… entonces (→)', '→', (a, b) => !a || b],
    e: ['si y solo si (↔)', '↔', (a, b) => a === b],
  },
  T = {
    p: ['p', v => v[0]],
    np: ['¬p', v => !v[0]],
    q: ['q', v => v[1]],
    nq: ['¬q', v => !v[1]],
    r: ['r', v => v[2]],
    nr: ['¬r', v => !v[2]],
  };
const o1 = Object.entries(T).map(([k, v]) => [k, v[0]]),
  o2 = Object.entries(OP).map(([k, v]) => [k, v[0]]);

export default {
  titulo: 'Tablas de verdad',
  curso: '1.º',
  texto: 'Combina proposiciones y descubre tautologías y contradicciones.',
  cursos: {
    1: [
      'La lógica formal estudia si un razonamiento es válido por su forma, sin mirar de qué habla. Las proposiciones (p, q, r) pueden ser verdaderas o falsas, y se unen con conectores.',
      '¬ es «no». ∧, «y»: solo es verdad si lo son las dos. ∨, «o»: basta con una. →, «si… entonces»: solo es falsa si la primera es verdadera y la segunda, falsa. ↔: es verdad si las dos valen lo mismo.',
      'Si una fórmula es verdadera en todas las filas, es una tautología. Si es falsa en todas, una contradicción. Si depende, una contingencia.',
    ],
    mas1: [
      [
        'Modus ponens y modus tollens',
        'Si p → q y p, entonces q. Si p → q y no q, entonces no p. Los dos son válidos.',
      ],
      [
        'Dos trampas',
        '«Si llueve, me mojo. Me he mojado. Luego ha llovido» no es válido: te pudo mojar un aspersor. Es la falacia de afirmar el consecuente.',
      ],
      [
        'Dentro de un chip',
        'Toda la informática se basa en esto: las puertas lógicas hacen ∧, ∨ y ¬ con electricidad.',
      ],
    ],
  },
  lab: {
    pestana: 'La fórmula',
    inicio: { a: 'p', x: 's', b: 'q', n: 0, y: 'y', c: 'r' },
    muestra: { a: 'p', x: 's', b: 'q', y: 'o', c: 'p' },
    mandos: [
      {
        id: 'n',
        nombre: 'El paréntesis',
        opciones: [
          [0, 'Afirmado'],
          [1, 'Negado'],
        ],
      },
      { id: 'a', nombre: 'Primera', opciones: o1 },
      { id: 'x', nombre: 'Conector de dentro', opciones: o2 },
      { id: 'b', nombre: 'Segunda', opciones: o1 },
      { id: 'y', nombre: 'Conector de fuera', opciones: o2 },
      { id: 'c', nombre: 'Tercera', opciones: o1 },
    ],
    calcula(E) {
      const R = [E.a, E.b, E.c].some(k => k.includes('r')),
        F = [];
      for (let i = 0; i < (R ? 8 : 4); i++) {
        const v = R ? [!(i & 4), !(i & 2), !(i & 1)] : [!(i & 2), !(i & 1), false],
          d0 = OP[E.x][2](T[E.a][1](v), T[E.b][1](v)),
          d = E.n ? !d0 : d0;
        F.push([v, d, OP[E.y][2](d, T[E.c][1](v))]);
      }
      const k = F.filter(f => f[2]).length;
      return {
        F,
        R,
        k,
        din: `${E.n ? '¬' : ''}(${T[E.a][0]} ${OP[E.x][1]} ${T[E.b][0]})`,
        fo: `${E.n ? '¬' : ''}(${T[E.a][0]} ${OP[E.x][1]} ${T[E.b][0]}) ${OP[E.y][1]} ${T[E.c][0]}`,
        tipo: k === F.length ? 'Tautología' : k ? 'Contingencia' : 'Contradicción',
        col: F.map(f => +f[2]).join(''),
      };
    },
    etiqueta: s => `${s.fo}: ${s.tipo.toLowerCase()}`,
    dibuja(s) {
      const n = s.F.length,
        h = Math.min(56, 340 / n),
        C = [...(s.R ? ['p', 'q', 'r'] : ['p', 'q']), s.din, 'todo'],
        X = s.R ? [90, 170, 250, 420, 610] : [100, 200, 390, 600];
      const cel = (v, x, y, g) =>
        rect(x - (g ? 62 : 34), y, g ? 124 : 68, h - 5, v ? '#dcfce7' : '#fee2e2', {
          r: 6,
          trazo: g ? (v ? VERDE : ROJO) : 'none',
        }) + texto(v ? 'V' : 'F', x, y + h / 2 + 6, 24, v ? VERDE : ROJO);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(s.fo, 480, 54, 40) +
        C.map((c, i) => texto(c, X[i], 106, 24, AZUL)).join('') +
        s.F.map((f, i) => {
          const y = 122 + i * h;
          return (
            (s.R ? f[0] : f[0].slice(0, 2)).map((v, j) => cel(v, X[j], y)).join('') +
            cel(f[1], X[X.length - 2], y) +
            cel(f[2], X[X.length - 1], y, true)
          );
        }).join('') +
        texto(s.tipo, 815, 250, s.tipo.length > 11 ? 29 : 33, s.k === n ? VERDE : s.k ? AZUL : ROJO) +
        texto(`${s.k} de ${n} verdaderas`, 815, 290, 22, GRIS)
      );
    },
    nota: 'La negación del paréntesis afecta a todo lo que lleva dentro.',
    panel: s => ({
      lema: s.tipo,
      texto:
        s.k === s.F.length
          ? 'Es verdad pase lo que pase: no dice nada del mundo, solo de la forma.'
          : s.k
            ? 'Para saber si es verdad hay que mirar el mundo.'
            : 'No puede ser verdad en ningún caso.',
    }),
    misiones: [
      [
        'Construye una tautología.',
        'Por ejemplo, algo como «si pasan las dos, pasa la primera».',
        '(p ∧ q) → p, entre otras.',
        s => s.k === s.F.length,
      ],
      [
        'Construye una contradicción.',
        'Afirma algo y, a la vez, lo contrario.',
        '(p ∧ q) ∧ ¬p, por ejemplo.',
        s => !s.k,
      ],
      [
        'Comprueba una de las leyes de De Morgan: que ¬(p ∨ q) sea equivalente a «ni p ni q». Construye ¬(p ∨ q) y únela con «y» a ¬p.',
        'Niega el paréntesis.',
        'Solo es verdad cuando las dos son falsas, igual que ¬p ∧ ¬q.',
        s => s.n === 1 && s.a === 'p' && s.x === 'o' && s.b === 'q' && s.y === 'y' && s.c === 'np',
      ],
      [
        'Haz una fórmula con p, q y r que solo sea falsa en una fila de las ocho.',
        'Un «si… entonces» solo falla en un caso.',
        '(p ∧ q) → r: falla si pasan p y q, pero no r.',
        s => s.R && s.F.length === 8 && s.k === 7,
      ],
    ],
  },
};
