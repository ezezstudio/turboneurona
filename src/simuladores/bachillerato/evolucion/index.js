import { TINTA, GRIS, AZUL, VERDE, NARANJA, rect, texto } from '../../../motor/trazos.js';

const W = {
  fi: ['fīlium', 'hijo'],
  no: ['noctem', 'noche'],
  oc: ['oculum', 'ojo'],
  te: ['tĕrram', 'tierra'],
  vi: ['vītam', 'vida'],
  po: ['pŏrtam', 'puerta'],
  lu: ['lŭpum', 'lobo'],
  fl: ['flammam', 'llama'],
  an: ['annum', 'año'],
  fa: ['factum', 'hecho'],
  ap: ['apĕrtum', 'abierto'],
  cl: ['clāvem', 'llave'],
};
const R = {
  m: ['Cae la -m final', w => w.replace(/m$/, ''), 'Dejó de pronunciarse ya en época romana.'],
  u: ['La -u final pasa a -o', w => w.replace(/u$/, 'o'), 'Las vocales finales se redujeron a a, e, o.'],
  b: [
    'ĕ, ŏ tónicas: ie, ue',
    w => w.replace('ĕ', 'ie').replace('ŏ', 'ue'),
    'Las vocales breves tónicas diptongan en castellano.',
  ],
  o: ['ŭ tónica pasa a o', w => w.replace('ŭ', 'o'), 'La u breve se abrió.'],
  s: [
    'p, t, c entre vocales: b, d, g',
    w =>
      /cul/.test(w)
        ? w
        : w.replace(/([aeiouāēīōūĕŏŭ])([ptc])(?=[aeiouāēīōūĕŏŭ])/, (_, v, c) => v + { p: 'b', t: 'd', c: 'g' }[c]),
    'Sonorización: las sordas entre vocales se vuelven sonoras.',
  ],
  i: ['Se pierde la vocal débil: -cul- → -cl-', w => w.replace('cul', 'cl'), 'Síncopa de la vocal átona interior.'],
  j: [
    '-li- + vocal y -cl- pasan a j',
    w => w.replace(/li(?=[aeou])/, 'j').replace(/(?<=[a-z])cl/, 'j'),
    'Pasó antes por un sonido parecido al de «ll».',
  ],
  c: [
    '-ct- pasa a -ch-',
    w => w.replace('act', 'ech').replace('ct', 'ch'),
    'Es propio del castellano. Si va detrás de «a», la vuelve «e».',
  ],
  l: [
    'pl-, fl-, cl- iniciales: ll-',
    w => w.replace(/^(pl|fl|cl)/, 'll'),
    'Los cultismos lo conservan: «flamígero», «clave».',
  ],
  n: [
    '-nn- pasa a ñ; -mm-, a m',
    w => w.replace('nn', 'ñ').replace('mm', 'm'),
    'La ñ nació al abreviar dos enes en los manuscritos.',
  ],
  f: ['f- inicial pasa a h-', w => w.replace(/^f(?=[aeiouī])/, 'h'), 'Primero se aspiró; hoy es muda.'],
};
const cor = w => w.replace(/[āīūō]/g, v => ({ ā: 'a', ī: 'i', ū: 'u', ō: 'o' })[v]);

export default {
  titulo: 'Del latín al castellano',
  curso: '1.º y 2.º',
  texto: 'Aplica las reglas de cambio y mira nacer una palabra.',
  cursos: {
    1: [
      'El castellano viene del latín que hablaba la gente, no del de los libros. Los sonidos cambiaron poco a poco y casi siempre igual: por eso se pueden escribir reglas.',
      'Se parte del acusativo, porque de él salió casi todo: «lupum», no «lupus».',
      'Una palabra patrimonial ha sufrido todos los cambios («ojo»). Un cultismo entró más tarde y casi no ha cambiado («ocular»). Si las dos vienen de la misma, son un doblete.',
    ],
    2: [
      'El orden importa. En «oculum» se perdió la «u» antes de que la «c» pudiera hacerse sonora: por eso dio «ojo» y no «oguo».',
      'Las vocales breves tónicas ĕ y ŏ diptongan en «ie» y «ue», salvo si un sonido palatal cercano lo impide, como en «noctem» → «noche».',
      'Comparar lenguas ayuda: «noche», «noite», «nit», «nuit», «notte» salen todas de «noctem».',
    ],
    mas1: [['Dobletes', 'Llave y clave, hecho y factor, llama y flama, hijo y filial, lobo y lupino.']],
    mas2: [
      [
        'La f y la h',
        'El cambio nació cerca de Cantabria y del norte de Burgos, quizá por influencia del vasco, que no tenía f.',
      ],
      ['Semicultismos', '«Siglo» o «virgen» cambiaron solo en parte: la Iglesia las seguía diciendo en latín.'],
    ],
  },
  lab: {
    pestana: 'La palabra',
    inicio: { p: 'vi', w: 'vītam', h: [], no_: '', ya: [] },
    muestra: {
      p: 'fi',
      w: 'hijo',
      h: [
        ['m', 'fīliu'],
        ['u', 'fīlio'],
        ['j', 'fījo'],
        ['f', 'hījo'],
      ],
    },
    mandos: [
      {
        id: 'p',
        nombre: 'Palabra latina',
        opciones: Object.entries(W).map(([k, v]) => [
          k,
          cor(v[0]).replace('ĕ', 'e').replace('ŏ', 'o').replace('ŭ', 'u'),
        ]),
      },
      ...Object.entries(R).map(([k, r]) => ({
        boton: r[0],
        icono: 'pi pi-arrow-right',
        hace(E) {
          if (E.pp !== E.p) {
            E.pp = E.p;
            E.w = W[E.p][0];
            E.h = [];
          }
          const n = r[1](E.w);
          if (n === E.w) {
            E.no_ = k;
            return;
          }
          E.no_ = '';
          E.w = n;
          E.h = [...E.h, [k, n]];
          if (cor(n) === W[E.p][1] && !E.ya.includes(E.p)) E.ya = [...E.ya, E.p];
        },
      })),
      {
        boton: 'Volver al latín',
        icono: 'pi pi-refresh',
        hace(E) {
          E.w = W[E.p][0];
          E.h = [];
          E.no_ = '';
          E.pp = E.p;
        },
      },
    ],
    calcula(E) {
      const nu = (E.pp !== undefined && E.pp !== E.p) || (E.pp === undefined && !E.h.length);
      return { H: nu ? [] : E.h, act: nu ? W[E.p][0] : E.w, fin: !nu && cor(E.w) === W[E.p][1] };
    },
    etiqueta: s => `De ${cor(W[s.p][0])} a ${cor(s.act)}`,
    dibuja(s) {
      const L = [[null, W[s.p][0]], ...s.H];
      return (
        rect(0, 0, 960, 480, '#faf7f2') +
        L.map(([k, w], i) => {
          const x = i % 3,
            f = Math.floor(i / 3),
            X = 170 + x * 310,
            Y = 90 + f * 145,
            u = i === L.length - 1;
          return (
            rect(X - 115, Y - 44, 230, 74, u ? (s.fin ? '#bbf7d0' : '#fff') : '#f1ece2', {
              r: 8,
              trazo: u ? (s.fin ? VERDE : AZUL) : '#d6d3d1',
              g: u ? 4 : 2,
            }) +
            texto(i ? w : w.toUpperCase(), X, Y + 6, 34, u && s.fin ? '#14532d' : TINTA) +
            (k
              ? texto(R[k][0].split(':')[0].replace(' entre vocales', ''), X, Y + 54, 17, GRIS)
              : texto('latín', X, Y + 54, 18, GRIS)) +
            (i && x ? texto('→', X - 155, Y + 5, 34, NARANJA) : '')
          );
        }).join('') +
        texto(
          s.fin ? `${W[s.p][0].toUpperCase()} → ${W[s.p][1]}` : 'Elige el siguiente cambio',
          480,
          462,
          26,
          s.fin ? VERDE : AZUL,
        )
      );
    },
    nota: 'ĕ, ŏ y ŭ son vocales breves; ī y ā, largas. Reglas simplificadas: en la historia real hubo pasos intermedios y excepciones.',
    dice: s => (s.fin ? '' : s.no_ ? `«${R[s.no_][0]}» no se puede aplicar aquí. Mira las letras que quedan.` : ''),
    panel: s => ({
      lema: s.fin ? `Ya es castellano: ${W[s.p][1]}` : 'Todavía no es castellano',
      texto: s.H.length ? R[s.H.at(-1)[0]][2] : 'Pulsa la regla que veas posible.',
      datos: [
        ['Cambios', s.H.length],
        ['Palabras completadas', s.ya.length],
      ],
    }),
    misiones: [
      [
        'Convierte «vitam» en «vida».',
        'Una letra cae al final y otra se suaviza en medio.',
        'La t entre vocales pasa a d, como en «amado» o «rueda».',
        s => s.ya.includes('vi'),
      ],
      [
        'Haz nacer una palabra con diptongo.',
        'Busca una con ĕ o con ŏ.',
        'En gallego, portugués y catalán no diptongó: «porta», «terra».',
        s => ['te', 'po', 'ap'].some(k => s.ya.includes(k)),
      ],
      ['Convierte «filium» en «hijo».', 'Son cuatro cambios.', 'Y «filial» es su cultismo.', s => s.ya.includes('fi')],
      [
        'Convierte «oculum» en «ojo».',
        'Antes de la j tiene que juntarse la c con la l.',
        'El mismo camino siguen «apicula», abeja, y «speculum», espejo.',
        s => s.ya.includes('oc'),
      ],
      [
        'Completa cinco palabras.',
        'Cambia de palabra arriba. Las que ya has hecho cuentan.',
        'Con once reglas has explicado siglos de historia de la lengua.',
        s => s.ya.length >= 5,
      ],
    ],
  },
};
