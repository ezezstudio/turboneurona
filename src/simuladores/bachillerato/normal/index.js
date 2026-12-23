import { AZUL, VERDE, ROJO, NARANJA, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const Fi = z => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z)),
    p =
      (Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)) *
      t *
      (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - p : p;
};

export default {
  titulo: 'La distribución normal',
  curso: '2.º',
  texto: 'Mueve media, desviación e intervalo, y lee la probabilidad.',
  cursos: {
    2: [
      'La distribución normal N(μ, σ) tiene forma de campana. La media μ dice dónde está el centro y la desviación típica σ, lo ancha que es. La probabilidad de un intervalo es el área bajo la curva.',
      'Para usar la tabla hay que tipificar: Z = (X − μ) : σ. Así, cualquier normal se convierte en la N(0, 1).',
      'A menos de una desviación de la media está el 68,3 % de los datos; a menos de dos, el 95,4 %; a menos de tres, el 99,7 %.',
    ],
    mas2: [
      [
        'Por qué sale tanto',
        'El teorema central del límite dice que la suma de muchas causas pequeñas e independientes se parece a una normal. Por eso aparece en estaturas, errores de medida o resultados de una fábrica.',
      ],
      [
        'Un punto no tiene probabilidad',
        'En una variable continua, P(X = 170) = 0. Solo tienen probabilidad los intervalos.',
      ],
    ],
  },
  lab: {
    pestana: 'La normal',
    inicio: { m: 170, s: 8, a: 170, b: 180 },
    muestra: { a: 162, b: 178 },
    mandos: [
      ['m', 'Media, μ', 150, 190, 1, 'cm'],
      ['s', 'Desviación típica, σ', 3, 15, 1, 'cm'],
      ['a', 'Desde', 130, 210, 1, v => (v === 130 ? '−∞' : `${v} cm`)],
      ['b', 'Hasta', 130, 210, 1, v => (v === 210 ? '+∞' : `${v} cm`)],
    ],
    calcula(E) {
      const za = (E.a - E.m) / E.s,
        zb = (E.b - E.m) / E.s,
        A = E.a === 130 ? 0 : Fi(za),
        B = E.b === 210 ? 1 : Fi(zb);
      return { za, zb, p: E.b > E.a ? Math.max(0, B - A) : 0 };
    },
    etiqueta: s => `Probabilidad ${numero(s.p, 4)}`,
    dibuja(s) {
      const f = x => Math.exp(-(((x - s.m) / s.s) ** 2) / 2) / s.s / Math.sqrt(2 * Math.PI),
        M = 0.14;
      const g = grafica({
        x: 60,
        y: 60,
        w: 840,
        h: 340,
        ejeX: [130, 210, 10, 'estatura (cm)'],
        ejeY: [0, M, 0.02, ''],
        sinNumeros: false,
        curvas: [{ f, color: AZUL, g: 5 }],
        sombra: s.b > s.a ? [f, s.a, s.b, NARANJA] : undefined,
      });
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        g +
        segmento(g.X(s.m), g.Y(0), g.X(s.m), g.Y(f(s.m)), VERDE, 3, { guion: true }) +
        texto('μ', g.X(s.m), g.Y(f(s.m)) - 12, 24, VERDE) +
        texto(
          s.b > s.a ? `P = ${numero(s.p, 4)}` : 'el intervalo está al revés',
          890,
          44,
          34,
          s.b > s.a ? '#c2410c' : ROJO,
          'end',
        )
      );
    },
    panel: s => ({
      cifra: ['Probabilidad', `${numero(s.p * 100, 2)} %`],
      datos: [
        ['z del primero', s.a === 130 ? '−∞' : numero(s.za, 2)],
        ['z del segundo', s.b === 210 ? '+∞' : numero(s.zb, 2)],
      ],
      texto: 'z dice a cuántas desviaciones típicas está de la media.',
    }),
    misiones: [
      [
        'Con μ = 170 y σ = 8, calcula la probabilidad de medir más de 186 cm.',
        'Lleva el segundo límite hasta +∞.',
        'Está a dos desviaciones: 0,0228.',
        s => s.m === 170 && s.s === 8 && s.a === 186 && s.b === 210,
      ],
      [
        'Marca un intervalo centrado en la media que contenga cerca del 95 % (entre el 94,5 y el 96).',
        'Dos desviaciones a cada lado.',
        '170 ± 16: de 154 a 186.',
        s => Math.abs(s.m - (s.a + s.b) / 2) < 0.01 && s.p > 0.945 && s.p < 0.96,
      ],
      [
        'Haz que un mismo intervalo, de 165 a 175, pase del 90 % cambiando solo la desviación típica.',
        'La campana tiene que ser más estrecha.',
        'Con σ = 3, casi todos se parecen a la media.',
        s => s.m === 170 && s.a === 165 && s.b === 175 && s.p > 0.9,
      ],
      [
        'Con μ = 170 y σ = 8, encuentra la estatura que solo supera el 10 % de la población (entre 9,5 y 10,6 %).',
        'Es el percentil 90: z ≈ 1,28.',
        '170 + 1,28 · 8 ≈ 180 cm.',
        s => s.m === 170 && s.s === 8 && s.b === 210 && s.p > 0.095 && s.p < 0.107,
      ],
    ],
  },
};
