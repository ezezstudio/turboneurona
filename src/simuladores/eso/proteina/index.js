import {
  TINTA,
  GRIS,
  ROJO,
  NARANJA,
  MORADO,
  rect,
  circ,
  camino,
  texto,
  serie,
  segmento,
} from '../../../motor/trazos.js';

const COD = {
  UUU: 'Phe',
  UUC: 'Phe',
  UUA: 'Leu',
  UUG: 'Leu',
  CUU: 'Leu',
  CUC: 'Leu',
  CUA: 'Leu',
  CUG: 'Leu',
  AUU: 'Ile',
  AUC: 'Ile',
  AUA: 'Ile',
  AUG: 'Met',
  GUU: 'Val',
  GUC: 'Val',
  GUA: 'Val',
  GUG: 'Val',
  UCU: 'Ser',
  UCC: 'Ser',
  UCA: 'Ser',
  UCG: 'Ser',
  CCU: 'Pro',
  CCC: 'Pro',
  CCA: 'Pro',
  CCG: 'Pro',
  ACU: 'Thr',
  ACC: 'Thr',
  ACA: 'Thr',
  ACG: 'Thr',
  GCU: 'Ala',
  GCC: 'Ala',
  GCA: 'Ala',
  GCG: 'Ala',
  UAU: 'Tyr',
  UAC: 'Tyr',
  UAA: '•',
  UAG: '•',
  UGA: '•',
  CAU: 'His',
  CAC: 'His',
  CAA: 'Gln',
  CAG: 'Gln',
  AAU: 'Asn',
  AAC: 'Asn',
  AAA: 'Lys',
  AAG: 'Lys',
  GAU: 'Asp',
  GAC: 'Asp',
  GAA: 'Glu',
  GAG: 'Glu',
  UGU: 'Cys',
  UGC: 'Cys',
  UGG: 'Trp',
  CGU: 'Arg',
  CGC: 'Arg',
  CGA: 'Arg',
  CGG: 'Arg',
  AGA: 'Arg',
  AGG: 'Arg',
  AGU: 'Ser',
  AGC: 'Ser',
  GGU: 'Gly',
  GGC: 'Gly',
  GGA: 'Gly',
  GGG: 'Gly',
};
/* Molde del principio de la beta-globina: Val His Leu Thr Pro Glu Glu */
const BASE = 'CACGTGGACTGAGGACTCCTC',
  PAR = { A: 'U', T: 'A', C: 'G', G: 'C' },
  CB = { A: '#15803d', T: '#dc2626', U: '#dc2626', C: '#0369a1', G: '#d97706' };
const lee = m => {
  const r = [];
  for (let i = 0; i < m.length; i += 3) {
    const a = COD[m.slice(i, i + 3)];
    r.push(a);
    if (a === '•') break;
  }
  return r;
};
const ORIG = lee([...BASE].map(b => PAR[b]).join(''));

export default {
  titulo: 'Del ADN a la proteína',
  curso: '4.º',
  texto: 'Cambia una base y comprueba si cambia la proteína.',
  simulador: true,
  cursos: {
    4: [
      'Un gen es un trozo de ADN con las instrucciones para fabricar una proteína. Primero se copia a ARN mensajero: es la transcripción. Después, el ribosoma lee el ARN de tres en tres letras: es la traducción.',
      'Cada grupo de tres letras se llama codón e indica un aminoácido. Si cambia una letra, hay una mutación. A veces la proteína cambia y a veces no.',
    ],
    mas4: [
      [
        'Un solo cambio',
        'Este es el principio de una proteína de la sangre, la beta-globina. En la anemia falciforme, el sexto aminoácido pasa de Glu a Val: basta una letra.',
      ],
      [
        'Un código para todos',
        'Una bacteria y una persona usan casi el mismo código. Por eso se puede fabricar insulina humana con bacterias.',
      ],
    ],
  },
  lab: {
    pestana: 'La proteína',
    inicio: { a: BASE, i: 16 },
    mandos: [
      ['i', 'Letra del ADN', 0, 20, 1, v => `la ${v + 1}.ª`],
      {
        boton: 'Cambiar la letra',
        icono: 'pi pi-refresh',
        principal: true,
        hace: E => {
          const q = 'ATCG';
          E.a = E.a.slice(0, E.i) + q[(q.indexOf(E.a[E.i]) + 1) % 4] + E.a.slice(E.i + 1);
        },
      },
    ],
    calcula({ a }) {
      const m = [...a].map(b => PAR[b]).join(''),
        p = lee(m),
        dif = [...a].filter((b, i) => b !== BASE[i]).length;
      return { m, p, dif, corta: p.includes('•'), igual: p.join() === ORIG.join() };
    },
    pulsa(E, x, y) {
      const i = Math.floor((x - 60) / 40);
      if (y < 150 && i >= 0 && i < 21) {
        E.i = i;
        const q = 'ATCG';
        E.a = E.a.slice(0, i) + q[(q.indexOf(E.a[i]) + 1) % 4] + E.a.slice(i + 1);
      }
    },
    etiqueta: s => `ADN ${s.a}, ARN ${s.m}, proteína ${s.p.join(' ')}`,
    dibuja(s) {
      const X = i => 60 + i * 40;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto('ADN', 30, 100, 20) +
        texto('ARN', 30, 220, 20) +
        rect(X(0), 122, 840, 10, GRIS) +
        rect(X(0), 178, 840, 10, NARANJA) +
        [...s.a]
          .map(
            (b, i) =>
              rect(X(i) + 3, 72, 34, 50, CB[b], { trazo: i === s.i ? TINTA : b !== BASE[i] ? ROJO : undefined, g: 5 }) +
              texto(b, X(i) + 20, 106, 26, '#fff'),
          )
          .join('') +
        [...s.m].map((b, i) => rect(X(i) + 3, 188, 34, 50, CB[b]) + texto(b, X(i) + 20, 222, 26, '#fff')).join('') +
        serie(7, i => camino(`M${X(i * 3) + 4} 250v12h112v-12`, 'none', { trazo: GRIS, g: 3 })) +
        s.p
          .map((a, i) => {
            const x = X(i * 3) + 60,
              c = a !== ORIG[i];
            return (
              (i ? segmento(x - 76, 350, x - 44, 350, GRIS, 6) : '') +
              (a === '•'
                ? rect(x - 40, 312, 80, 76, ROJO) + texto('STOP', x, 358, 24, '#fff')
                : circ(x, 350, 44, c ? '#fecaca' : '#ddd6fe', { trazo: c ? ROJO : MORADO, g: 4 }) +
                  texto(a, x, 359, 26))
            );
          })
          .join('') +
        texto('proteína', 60, 440, 22, MORADO, 'start')
      );
    },
    nota: 'Toca una letra del ADN para cambiarla. Se muestra solo el principio del gen, sin la señal de inicio.',
    dice: s =>
      !s.dif
        ? 'Esta es la versión más común.'
        : s.corta
          ? 'Ha aparecido una señal de parada: la proteína queda cortada.'
          : s.igual
            ? 'El ADN ha cambiado, pero la proteína es la misma: mutación silenciosa.'
            : 'Ha cambiado algún aminoácido.',
    panel: s => ({
      lema: s.p.filter(a => a !== '•').join(' · '),
      datos: [
        ['Letras cambiadas', s.dif],
        ['Aminoácidos distintos', s.p.filter((a, i) => a !== ORIG[i]).length],
      ],
      texto: 'La A se empareja con U en el ARN; la T, con A; la C, con G, y la G, con C.',
    }),
    misiones: [
      [
        'Cambia una letra y consigue otra proteína.',
        'Toca cualquier letra y mira abajo.',
        'Es una mutación puntual.',
        s => s.dif === 1 && !s.igual && !s.corta,
      ],
      [
        'Cambia una sola letra sin que cambie la proteína.',
        'Prueba con la tercera letra de un codón.',
        'Varios codones significan lo mismo. Eso protege de muchos errores.',
        s => s.dif === 1 && s.igual,
      ],
      [
        'Corta la proteína antes de tiempo con un solo cambio.',
        'Los codones de parada son UAA, UAG y UGA. GAG se parece mucho a uno.',
        'Suele ser grave: falta casi toda la proteína.',
        s => s.dif === 1 && s.corta,
      ],
      [
        'Con un solo cambio, pasa el sexto aminoácido de Glu a Val.',
        'En el ARN, GAG tiene que pasar a GUG.',
        'Es la mutación de la anemia falciforme.',
        s => s.dif === 1 && s.p[5] === 'Val' && s.p[6] === 'Glu',
      ],
    ],
  },
};
