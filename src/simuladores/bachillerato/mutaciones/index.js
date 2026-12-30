import { TINTA, GRIS, VERDE, ROJO, MORADO, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';

const B = 'UCAG',
  AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NO = {
  F: 'Fen',
  L: 'Leu',
  S: 'Ser',
  Y: 'Tir',
  '*': 'FIN',
  C: 'Cis',
  W: 'Trp',
  P: 'Pro',
  H: 'His',
  Q: 'Gln',
  R: 'Arg',
  I: 'Ile',
  M: 'Met',
  T: 'Tre',
  N: 'Asn',
  K: 'Lis',
  V: 'Val',
  A: 'Ala',
  D: 'Asp',
  E: 'Glu',
  G: 'Gli',
};
const O = 'AUGGUGCACCUGACUCCUGAGGAGUAA',
  lee = m => {
    const r = [];
    for (let i = 0; i + 2 < m.length; i += 3) {
      const a = AA[B.indexOf(m[i]) * 16 + B.indexOf(m[i + 1]) * 4 + B.indexOf(m[i + 2])];
      r.push(a);
      if (a === '*') break;
    }
    return r;
  };

export default {
  titulo: 'Mutaciones',
  curso: '2.º',
  texto: 'Cambia, quita o añade bases y lee la proteína que sale.',
  simulador: true,
  cursos: {
    2: [
      'El ARN mensajero se lee de tres en tres bases. Cada triplete, o codón, corresponde a un aminoácido. Como hay 64 codones y 20 aminoácidos, varios significan lo mismo: el código está degenerado.',
      'Una sustitución cambia una base. Puede ser silenciosa (mismo aminoácido), de cambio de sentido (otro aminoácido) o sin sentido (aparece un FIN antes de tiempo).',
      'Si se añade o se quita una base, se corre toda la pauta de lectura: es mucho más grave. Si se quitan tres, solo falta un aminoácido.',
    ],
    mas2: [
      [
        'La anemia falciforme',
        'Este trozo es el principio de la hemoglobina beta. Cambiar una sola base, GAG por GUG, pone valina en vez de ácido glutámico, y los glóbulos rojos se deforman. Quien tiene una sola copia resiste mejor la malaria.',
      ],
      ['Causas', 'Errores al copiar, radiación ultravioleta, tabaco… La célula repara casi todas.'],
      ['Sin mutaciones no hay evolución', 'Son la fuente de la variabilidad. Solo se heredan las de los gametos.'],
    ],
  },
  lab: {
    pestana: 'El mensaje',
    inicio: { m: O, i: 0 },
    muestra: { m: 'AUGGUGCACCUGACUCCUGUGGAGUAA', i: 19 },
    mandos: [
      ['i', 'Base elegida', 0, 26, 1, v => v + 1],
      ...[...'ACGU'].map(b => ({
        boton: `Cambiar por ${b}`,
        icono: 'pi pi-pencil',
        no: s => s.m[s.i] === b,
        hace: E => {
          E.m = E.m.slice(0, E.i) + b + E.m.slice(E.i + 1);
        },
      })),
      {
        boton: 'Quitar la base',
        icono: 'pi pi-minus',
        no: s => s.m.length < 22,
        hace: E => {
          if (E.m.length > 21) E.m = E.m.slice(0, E.i) + E.m.slice(E.i + 1);
        },
      },
      {
        boton: 'Añadir una A',
        icono: 'pi pi-plus',
        no: s => s.m.length > 29,
        hace: E => {
          if (E.m.length < 30) E.m = E.m.slice(0, E.i) + 'A' + E.m.slice(E.i);
        },
      },
    ],
    pulsa(E, x, y) {
      const k = Math.floor((x - 34) / 30);
      if (y > 110 && y < 175 && k >= 0 && k < Math.min(27, E.m.length)) E.i = k;
    },
    calcula(E) {
      const p = lee(E.m),
        o = lee(O),
        d = E.m.length - O.length,
        ini = p[0] === 'M',
        fin = p.at(-1) === '*',
        dif = [...E.m].filter((b, i) => b !== O[i]).length,
        ig = p.join('') === o.join('');
      return {
        p,
        o,
        d,
        dif,
        ini,
        ig,
        tipo:
          E.m === O
            ? 'Sin cambios'
            : !ini
              ? 'No empieza: falta AUG'
              : d % 3
                ? 'Cambio de la pauta de lectura'
                : d
                  ? 'Pierde o gana aminoácidos enteros'
                  : ig
                    ? 'Silenciosa'
                    : fin && p.length < o.length
                      ? 'Sin sentido: proteína cortada'
                      : !fin
                        ? 'Se ha perdido el final'
                        : 'Cambio de sentido',
      };
    },
    etiqueta: s => `${s.tipo}. Proteína: ${s.p.map(a => NO[a]).join(', ')}`,
    dibuja(s) {
      const col = { A: '#fca5a5', C: '#93c5fd', G: '#86efac', U: '#fde047' },
        W = 30,
        F1 = (m, y, sel) =>
          [...m]
            .map(
              (b, i) =>
                rect(34 + i * W, y, W - 3, 44, col[b], { trazo: sel && i === s.i ? TINTA : 'none', g: 4, r: 4 }) +
                texto(b, 34 + i * W + 13.5, y + 31, 23) +
                (sel && b !== O[i] && s.d === 0 ? circ(34 + i * W + 13.5, y - 10, 5, ROJO) : ''),
            )
            .join(''),
        pr = (p, y, ref) =>
          p
            .map((a, i) => {
              const x = 34 + i * 90 + 43.5,
                k = !ref || a === ref[i];
              return (
                rect(x - 40, y, 80, 46, a === '*' ? '#475569' : k ? '#ddd6fe' : '#fecaca', {
                  r: 22,
                  trazo: a === '*' ? 'none' : k ? '#6d28d9' : ROJO,
                }) + texto(NO[a], x, y + 31, 23, a === '*' ? '#fff' : k ? '#4c1d95' : '#991b1b')
              );
            })
            .join('');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('Tu ARN mensajero', 34, 60, 23, TINTA, 'start') +
        F1(s.m, 122, true) +
        serie(Math.floor(s.m.length / 3), i =>
          segmento(36 + i * 90, 176, 36 + i * 90 + 82, 176, i < s.p.length ? MORADO : '#cbd5e1', 4),
        ) +
        pr(s.p, 192, s.o) +
        texto('El original', 34, 310, 23, GRIS, 'start') +
        `<g opacity=".6">${F1(O, 326)}${pr(s.o, 384)}</g>` +
        texto(s.tipo, 926, 60, 28, s.ig ? VERDE : ROJO, 'end')
      );
    },
    nota: 'Es el principio del gen de la hemoglobina beta, con un final añadido para que quepa. Toca una base para elegirla.',
    panel: s => ({
      lema: s.tipo,
      datos: [
        ['Bases', s.m.length],
        ['Aminoácidos', s.p.filter(a => a !== '*').length],
        ['Base elegida', s.m[s.i] ?? '—'],
      ],
    }),
    misiones: [
      [
        'Haz una mutación silenciosa.',
        'Cambia la tercera base de un codón.',
        'La tercera base muchas veces da igual: el código está degenerado.',
        s => s.m !== O && !s.d && s.ig,
      ],
      [
        'Provoca la anemia falciforme: cambia el primer ácido glutámico (Glu) por valina.',
        'De GAG a GUG.',
        'Una sola base entre miles cambia la forma de los glóbulos rojos.',
        s => s.p.join('') === 'MVHLTPVE*',
      ],
      [
        'Haz una mutación sin sentido: que la proteína se corte antes con un solo cambio.',
        'Los codones de final son UAA, UAG y UGA. GAG está muy cerca de uno.',
        'De GAG a UAG. La proteína suele quedar inservible.',
        s => !s.d && s.dif === 1 && s.tipo.startsWith('Sin sentido'),
      ],
      [
        'Añade o quita una sola base y mira qué les pasa a todos los aminoácidos de detrás.',
        'Hazlo cerca del principio, después de AUG.',
        'Se corre la pauta de lectura: cambia casi todo.',
        s => s.ini && Math.abs(s.d) === 1,
      ],
    ],
  },
};
