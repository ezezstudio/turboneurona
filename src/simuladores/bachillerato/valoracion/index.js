import { TINTA, GRIS, AZUL, ROJO, rect, camino, poli, texto, serie, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const AC = { hcl: ['HCl 0,1 M', null], ace: ['Ácido acético 0,1 M', 1.8e-5], fen: ['Ácido láctico 0,1 M', 1.4e-4] };
const IN = {
  fe: ['Fenolftaleína', 8.2, 10, '#ffffff', '#ec4899'],
  na: ['Naranja de metilo', 3.1, 4.4, '#ef4444', '#facc15'],
  az: ['Azul de bromotimol', 6, 7.6, '#facc15', '#2563eb'],
};
const pH = (a, v) => {
  const K = AC[a][1],
    Va = 25,
    ca = (0.1 * Va) / (Va + v),
    cb = (0.1 * v) / (Va + v);
  let x = 0,
    y = 14;
  for (let i = 0; i < 60; i++) {
    const m = (x + y) / 2,
      h = 10 ** -m,
      z = K ? (ca * K) / (K + h) : ca;
    if (cb + h - 1e-14 / h - z > 0) x = m;
    else y = m;
  }
  return (x + y) / 2;
};

export default {
  titulo: 'Valoraciones y pH',
  curso: '2.º',
  texto: 'Añade base gota a gota hasta el punto de equivalencia.',
  simulador: true,
  cursos: {
    2: [
      'El pH mide la acidez: pH = −log [H₃O⁺]. Un ácido fuerte, como el HCl, se disocia entero. Uno débil, solo en parte, según su constante Kₐ.',
      'En una valoración se añade base de concentración conocida hasta neutralizar el ácido. En el punto de equivalencia, los moles de base son iguales a los de ácido: Vₐ·Mₐ = V_b·M_b.',
      'Con un ácido fuerte, la equivalencia está en pH 7. Con uno débil, por encima de 7, porque queda su base conjugada. El indicador se elige para que cambie de color en ese salto.',
    ],
    mas2: [
      [
        'La disolución reguladora',
        'A mitad de camino, con un ácido débil, el pH apenas cambia: pH = pKₐ. La sangre usa ese truco para mantenerse entre 7,35 y 7,45.',
      ],
      ['Una gota', 'Cerca de la equivalencia, una sola gota puede cambiar el pH varias unidades.'],
    ],
  },
  lab: {
    pestana: 'La bureta',
    inicio: { a: 'hcl', i: 'fe', v: 0 },
    muestra: { a: 'ace', v: 25.1 },
    titular: {
      id: 'a',
      nombre: 'Ácido',
      opciones: Object.entries(AC).map(([k, w]) => [k, w[0].replace(' 0,1 M', '')]),
    },
    mandos: [
      { id: 'i', nombre: 'Indicador', opciones: Object.entries(IN).map(([k, w]) => [k, w[0]]) },
      ['v', 'NaOH añadido', 0, 50, 0.1, 'mL'],
      {
        boton: 'Un chorro',
        icono: 'pi pi-plus',
        hace: E => {
          E.v = +Math.min(50, E.v + 5).toFixed(1);
        },
      },
      {
        boton: 'Una gota',
        icono: 'pi pi-plus',
        hace: E => {
          E.v = +Math.min(50, E.v + 0.1).toFixed(1);
        },
      },
      {
        boton: 'Vaciar',
        icono: 'pi pi-trash',
        hace: E => {
          E.v = 0;
        },
      },
    ],
    calcula(E) {
      const p = pH(E.a, E.v),
        [, a, b] = IN[E.i],
        f = Math.max(0, Math.min(1, (p - a) / (b - a))),
        pe = pH(E.a, 25);
      return {
        p,
        f,
        pe,
        pK: AC[E.a][1] ? -Math.log10(AC[E.a][1]) : null,
        vir: f > 0 && f < 1,
        bien:
          pH(E.a, 24.9) < b &&
          pH(E.a, 25.1) > a &&
          Math.abs((a + b) / 2 - pe) < 3.2 &&
          !(E.a !== 'hcl' && E.i === 'na'),
      };
    },
    etiqueta: s => `pH ${numero(s.p, 2)} con ${numero(s.v, 1)} mililitros`,
    dibuja(s) {
      const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
        A = h(IN[s.i][3]),
        B = h(IN[s.i][4]),
        c = `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * s.f)).join(',')})`,
        n = 390 - s.v * 0.9,
        sm = Array.from({ length: 251 }, (_, i) => [i / 5, pH(s.a, i / 5)]);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(196, 14, 28, 230, '#fff', { trazo: GRIS, g: 3 }) +
        rect(198, 16 + s.v * 4.2, 24, 226 - s.v * 4.2, '#bae6fd') +
        serie(
          6,
          i => segmento(224, 20 + i * 42, 236, 20 + i * 42, GRIS, 2.5) + texto(i * 10, 256, 27 + i * 42, 18, GRIS),
        ) +
        poli(
          [
            [200, 244],
            [220, 244],
            [212, 280],
            [208, 280],
          ],
          GRIS,
        ) +
        rect(180, 254, 60, 8, TINTA) +
        camino('M182 292V340L110 440Q104 456 122 456H298Q316 456 310 440L238 340V292', '#fff', { trazo: TINTA, g: 4 }) +
        poli(
          [
            [210 - (n - 292) * 0.68 + 8, n],
            [210 + (n - 292) * 0.68 - 8, n],
            [306, 446],
            [298, 453],
            [122, 453],
            [114, 446],
          ],
          c,
          { op: 0.85, trazo: '#94a3b8' },
        ) +
        grafica({
          x: 440,
          y: 30,
          w: 480,
          h: 370,
          ejeX: [0, 50, 10, 'NaOH 0,1 M (mL)'],
          ejeY: [0, 14, 2, 'pH'],
          curvas: [
            { pts: sm.filter(q => q[0] <= s.v), color: AZUL, g: 5 },
            { pts: sm, color: '#94a3b8', g: 2, guion: true },
          ],
          puntos: [[s.v, s.p, ROJO]],
        }) +
        rect(441, 400 - (IN[s.i][2] / 14) * 370, 478, ((IN[s.i][2] - IN[s.i][1]) / 14) * 370, IN[s.i][4], {
          op: 0.22,
        }) +
        texto(`pH ${numero(s.p, 1)}`, 335, 330, 26, TINTA, 'start')
      );
    },
    nota: '25 mL de ácido 0,1 M. La banda de color de la gráfica es la zona en la que cambia el indicador.',
    dice: s => (s.vir ? 'El indicador está cambiando de color.' : ''),
    panel: s => ({
      cifra: ['pH', numero(s.p, 2)],
      datos: [
        ['pKₐ', s.pK ? numero(s.pK, 2) : 'ácido fuerte'],
        ['pH en la equivalencia', s.v >= 25 ? numero(s.pe, 2) : 'aún no has llegado'],
      ],
    }),
    misiones: [
      [
        'Neutraliza el HCl: llega justo al punto de equivalencia.',
        'La misma concentración que el ácido, así que el mismo volumen.',
        '25 mL y pH 7.',
        s => s.a === 'hcl' && s.v === 25,
      ],
      [
        'Llega a la equivalencia del ácido acético y mira su pH.',
        'También son 25 mL.',
        'pH 8,7: el acetato que queda es una base débil.',
        s => s.a === 'ace' && s.v === 25,
      ],
      [
        'Con ese ácido, elige un indicador que cambie demasiado pronto y comprueba el error: que ya haya cambiado del todo con menos de 20 mL.',
        'Uno que vire en medio ácido.',
        'El naranja de metilo no vale para ácidos débiles. La fenolftaleína, sí.',
        s => s.a === 'ace' && s.i === 'na' && s.f === 1 && s.v < 20,
      ],
      [
        'Prepara una disolución reguladora de ácido acético en la que el pH sea igual al pKₐ.',
        'La mitad del ácido convertida en acetato.',
        'Con 12,5 mL: pH 4,74. Ahí el pH es muy difícil de mover.',
        s => s.a === 'ace' && s.v === 12.5,
      ],
    ],
  },
};
