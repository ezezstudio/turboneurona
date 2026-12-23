import { TINTA, GRIS, AZUL, rect, poli, linea, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const S = {
  agua: ['Agua', 'H₂O', 18, 1, '#7dd3fc'],
  sal: ['Sal', 'NaCl', 58.4, 2.16, '#f1f5f9'],
  azucar: ['Azúcar', 'C₁₂H₂₂O₁₁', 342, 1.59, '#fef3c7'],
  hierro: ['Hierro', 'Fe', 55.8, 7.87, '#64748b'],
  oro: ['Oro', 'Au', 197, 19.3, '#facc15'],
};

export default {
  titulo: 'El mol',
  curso: '4.º',
  texto: 'Pesa sustancias y cuenta cuántos moles y moléculas hay.',
  cursos: {
    4: [
      'Los átomos son tan pequeños que se cuentan por paquetes. Un mol son 6,022 × 10²³ partículas. Ese número se llama número de Avogadro.',
      'La masa de un mol, en gramos, es la masa molecular. Un mol de agua son 18 gramos. Para pasar de gramos a moles: n = m : M.',
    ],
    mas4: [
      ['Para hacerse una idea', 'Un mol de granos de arena cubriría toda España con una capa de cientos de metros.'],
      ['Los gases', 'Un mol de cualquier gas, a 0 °C y 1 atmósfera, ocupa unos 22,4 litros.'],
    ],
  },
  lab: {
    pestana: 'En la balanza',
    inicio: { q: 'agua', m: 5 },
    muestra: { q: 'agua', m: 90 },
    titular: { id: 'q', nombre: 'Sustancia', opciones: Object.entries(S).map(([k, v]) => [k, v[0]]) },
    mandos: [['m', 'Masa', 1, 400, 1, 'g']],
    calcula(E) {
      const [, f, M, d] = S[E.q],
        n = E.m / M;
      return { f, M, n, N: n * 6.022, v: E.m / d };
    },
    etiqueta: s => `${s.m} gramos de ${S[s.q][0].toLowerCase()} son ${numero(s.n, 2)} moles`,
    dibuja(s) {
      const c = S[s.q][4],
        a = Math.cbrt(s.v) * 24;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        (s.q === 'agua'
          ? rect(225 - 90, 330 - s.v * 0.7, 180, s.v * 0.7, c) +
            linea(
              [
                [132, 40],
                [132, 332],
                [318, 332],
                [318, 40],
              ],
              GRIS,
              5,
            )
          : ['hierro', 'oro'].includes(s.q)
            ? rect(225 - a / 2, 332 - a, a, a, c, { trazo: TINTA })
            : poli(
                [
                  [225 - a * 0.9, 332],
                  [225, 332 - a * 0.95],
                  [225 + a * 0.9, 332],
                ],
                c,
                { trazo: GRIS },
              )) +
        rect(90, 332, 270, 14, TINTA) +
        rect(80, 346, 290, 84, GRIS, { r: 8 }) +
        rect(130, 366, 190, 44, '#dcfce7') +
        texto(`${s.m} g`, 225, 398, 30) +
        texto(s.f, 690, 80, 40) +
        texto(`1 mol = ${numero(s.M, 1)} g`, 690, 125, 24, GRIS) +
        texto(`${numero(s.n, 2)} mol`, 690, 200, 48, AZUL) +
        texto(
          `${numero(s.N, 2)} × 10²³ ${['hierro', 'oro'].includes(s.q) ? 'átomos' : s.q === 'sal' ? 'pares de iones' : 'moléculas'}`,
          690,
          250,
          24,
        ) +
        serie(
          Math.min(14, Math.floor(s.n + 0.005)),
          i =>
            rect(500 + (i % 7) * 56, 300 + Math.floor(i / 7) * 60, 46, 46, c, { trazo: TINTA }) +
            texto('mol', 523 + (i % 7) * 56, 329 + Math.floor(i / 7) * 60, 18),
        ) +
        (s.n > 14 ? texto('…', 700, 440, 30) : '')
      );
    },
    nota: 'Cada caja es un mol completo.',
    panel: s => ({
      cifra: ['Moles', numero(s.n, 2)],
      datos: [
        ['Masa', `${s.m} g`],
        ['Masa de un mol', `${numero(s.M, 1)} g`],
        ['Partículas', `${numero(s.N, 2)} × 10²³`],
        ['Volumen', `${numero(s.v, 1)} cm³`],
      ],
      texto: `n = m : M = ${s.m} : ${numero(s.M, 1)}`,
    }),
    misiones: [
      [
        'Pesa 1 mol de agua.',
        'H₂O: 1 + 1 + 16.',
        '18 gramos: poco más que una cucharada.',
        s => s.q === 'agua' && s.m === 18,
      ],
      ['Pesa 5 moles de agua.', 'Multiplica por la masa de un mol.', '90 gramos.', s => s.q === 'agua' && s.m === 90],
      [
        'Pesa medio mol de azúcar.',
        'Un mol son 342 gramos.',
        '171 gramos. Son moléculas grandes: un mol pesa mucho.',
        s => s.q === 'azucar' && s.m === 171,
      ],
      [
        'Consigue 12,04 × 10²³ átomos de hierro, con un error de menos del 1 %.',
        'Es el doble del número de Avogadro.',
        'Dos moles: unos 112 gramos.',
        s => s.q === 'hierro' && Math.abs(s.N - 12.044) < 0.12,
      ],
      [
        '¿Qué tiene más átomos, 100 gramos de hierro o 100 de oro? Pon el que tenga más.',
        'Mira cuántos moles salen de cada uno.',
        'El hierro: sus átomos son más ligeros, así que caben más en 100 gramos.',
        s => s.q === 'hierro' && s.m === 100,
      ],
    ],
  },
};
