import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, texto, flecha, serie } from '../../../motor/trazos.js';

const OR = [
  ['1s', 2],
  ['2s', 2],
  ['2p', 6],
  ['3s', 2],
  ['3p', 6],
  ['4s', 2],
  ['3d', 10],
  ['4p', 6],
];
const EL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(
  ' ',
);
const NO =
  'hidrógeno helio litio berilio boro carbono nitrógeno oxígeno flúor neón sodio magnesio aluminio silicio fósforo azufre cloro argón potasio calcio escandio titanio vanadio cromo manganeso hierro cobalto níquel cobre cinc galio germanio arsénico selenio bromo kriptón'.split(
    ' ',
  );
const conf = e => {
  const o = OR.map(([, m]) => {
    const k = Math.min(m, e);
    e -= k;
    return k;
  });
  return o;
};
const SUP = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);

export default {
  titulo: 'Configuración electrónica',
  curso: '1.º y 2.º',
  texto: 'Llena los orbitales en orden y sitúa el elemento.',
  cursos: {
    1: [
      'Los electrones se reparten en capas y subcapas: s caben 2; p, 6; d, 10; f, 14. Se llenan de menor a mayor energía, en el orden del diagrama de Moeller: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p…',
      'La última capa es la de valencia: de ella dependen el grupo y la química del elemento. Los de un mismo grupo acaban igual.',
    ],
    2: [
      'El principio de exclusión de Pauli dice que en un orbital caben dos electrones, con espines opuestos. La regla de Hund, que en una subcapa se ocupan primero todos los orbitales, de uno en uno.',
      'Cuatro números cuánticos describen cada electrón: n (capa), l (forma), mₗ (orientación) y mₛ (espín).',
      'El radio atómico crece hacia abajo y hacia la izquierda de la tabla; la energía de ionización y la electronegatividad, al revés.',
    ],
    mas1: [
      [
        'Iones',
        'Al formar un ion positivo, los metales de transición pierden primero los electrones 4s y después los 3d.',
      ],
    ],
    mas2: [
      [
        'Dos excepciones',
        'El cromo es [Ar] 3d⁵ 4s¹ y el cobre, [Ar] 3d¹⁰ 4s¹: una subcapa d a medias o llena es más estable. Este simulador las tiene en cuenta.',
      ],
      ['Paramagnéticos', 'Si hay electrones desapareados, la sustancia es atraída por un imán.'],
    ],
  },
  lab: {
    pestana: 'El átomo',
    inicio: { Z: 6, q: 0 },
    muestra: { Z: 8 },
    mandos: [
      ['Z', 'Número atómico, Z', 1, 36, 1, ''],
      ['q', 'Carga del ion', -3, 3, 1, v => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : 'neutro')],
    ],
    calcula(E) {
      let o = conf(E.Z);
      if (E.Z === 24 || E.Z === 29) {
        o[5] = 1;
        o[6]++;
      }
      let e = E.Z - E.q;
      if (E.q > 0) {
        let k = Math.min(E.q, E.Z);
        const or = [7, 5, 6, 4, 3, 2, 1, 0];
        o = [...o];
        for (const i of or) {
          const x = Math.min(k, o[i]);
          o[i] -= x;
          k -= x;
        }
      } else if (E.q < 0) {
        o = e > 36 ? o : conf(e);
      }
      e = o.reduce((a, b) => a + b, 0);
      const N = OR.map((r, i) => (o[i] ? +r[0][0] : 0)),
        n = Math.max(0, ...N),
        des = o.reduce((t, k, i) => {
          const m = OR[i][1] / 2;
          return t + (k <= m ? k : 2 * m - k);
        }, 0),
        noble =
          [2, 10, 18, 36].includes(e) && [2, 10, 18, 36].includes(e) && JSON.stringify(o) === JSON.stringify(conf(e)),
        val = o.reduce((t, k, i) => t + (+OR[i][0][0] === n ? k : 0), 0);
      return {
        o,
        e,
        n,
        des,
        noble,
        val,
        sy: EL[E.Z - 1],
        no: NO[E.Z - 1],
        es:
          o
            .map((k, i) => (k ? OR[i][0] + SUP(k) : ''))
            .filter(Boolean)
            .join(' ') || 'sin electrones',
      };
    },
    etiqueta: s => `${s.no}${s.q ? `, ion de carga ${s.q > 0 ? 'más' : 'menos'} ${Math.abs(s.q)}` : ''}: ${s.es}`,
    dibuja(s) {
      const Y = [420, 362, 326, 268, 232, 180, 144, 100],
        X0 = { s: 150, p: 250, d: 420 };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        OR.map(([t, m], i) => {
          const k = s.o[i],
            n = m / 2;
          return (
            texto(t, 60, Y[i] + 26, 24, k ? AZUL : GRIS) +
            serie(n, j => {
              const x = X0[t[1]] + j * 42,
                u = k > j,
                d = k > n + j;
              return (
                rect(x, Y[i], 40, 33, k ? '#fff' : '#f1f5f9', { trazo: k ? TINTA : '#cbd5e1' }) +
                (u ? texto('↑', x + 13, Y[i] + 25, 24, ROJO) : '') +
                (d ? texto('↓', x + 28, Y[i] + 25, 24, AZUL) : '')
              );
            })
          );
        }).join('') +
        flecha(24, 440, 24, 90, GRIS, 3, '') +
        texto('energía', 40, 72, 19, GRIS) +
        rect(700, 60, 190, 170, '#fff', { trazo: TINTA, g: 4, r: 6 }) +
        texto(s.Z, 724, 94, 24, GRIS) +
        texto(s.sy + (s.q ? (Math.abs(s.q) > 1 ? SUP(Math.abs(s.q)) : '') + (s.q > 0 ? '⁺' : '⁻') : ''), 795, 162, 64) +
        texto(s.no, 795, 210, 23) +
        texto(`${s.e} ${s.e === 1 ? 'electrón' : 'electrones'}`, 795, 280, 23) +
        texto(s.noble ? 'como un gas noble' : `${s.des} sin pareja`, 795, 316, 23, s.noble ? VERDE : TINTA) +
        texto(s.es, 795, 440, s.es.length > 26 ? 18 : 22, AZUL)
      );
    },
    panel: s => ({
      lema: s.es,
      datos: [
        ['Capa de valencia', s.n || '—'],
        ['Electrones en ella', s.val],
        ['Desapareados', s.des],
      ],
      texto: s.des ? 'Tiene electrones sin pareja: es paramagnético.' : 'Todos emparejados: es diamagnético.',
    }),
    misiones: [
      [
        'Encuentra el elemento cuya configuración acaba en 3p⁵.',
        'Está justo antes de un gas noble.',
        'El cloro, un halógeno. Le falta un electrón.',
        s => !s.q && s.Z === 17,
      ],
      [
        'Convierte el sodio en un ion con configuración de gas noble.',
        '¿Le cuesta menos perder uno o ganar siete?',
        'Na⁺ tiene la del neón.',
        s => s.Z === 11 && s.q === 1,
      ],
      [
        'Encuentra el elemento, de los diez primeros, con más electrones desapareados.',
        'La regla de Hund: tres orbitales p, uno en cada uno.',
        'El nitrógeno, con tres.',
        s => !s.q && s.Z === 7,
      ],
      [
        'Haz el ion Fe²⁺ y mira de dónde salen los dos electrones.',
        'El hierro es el 26.',
        'Salen del 4s, no del 3d, aunque el 3d se llenara después.',
        s => s.Z === 26 && s.q === 2,
      ],
      [
        'Encuentra uno de los dos elementos que se saltan el orden.',
        'Mira hacia el final de la primera fila de metales de transición, o a la mitad.',
        'Cromo o cobre: 4s¹.',
        s => !s.q && (s.Z === 24 || s.Z === 29),
      ],
    ],
  },
};
