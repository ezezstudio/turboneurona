import { TINTA, GRIS, AZUL, ROJO, rect, circ, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const R = 0.082;

export default {
  titulo: 'Gases ideales y mezclas',
  curso: '1.º',
  texto: 'Usa PV = nRT y reparte la presión entre dos gases.',
  simulador: true,
  cursos: {
    1: [
      'La ecuación de los gases ideales une cuatro magnitudes: P·V = n·R·T, con R = 0,082 atm·L/(mol·K). La temperatura va siempre en kelvin.',
      'En condiciones normales (0 °C y 1 atm), un mol de cualquier gas ideal ocupa 22,4 litros.',
      'Según la ley de Dalton, en una mezcla cada gas ejerce su presión parcial, como si estuviera solo: Pᵢ = χᵢ · P total, donde χᵢ es su fracción molar.',
    ],
    mas1: [
      [
        'Cuándo falla',
        'A presiones muy altas o temperaturas muy bajas, las partículas ocupan sitio y se atraen: el gas deja de ser ideal.',
      ],
      ['Densidad de un gas', 'd = P·M : (R·T). Por eso un globo de aire caliente sube.'],
      [
        'Bucear',
        'A 40 metros hay 5 atm. La presión parcial del nitrógeno también se multiplica por cinco y puede causar narcosis.',
      ],
    ],
  },
  lab: {
    pestana: 'El recipiente',
    inicio: { a: 1, b: 0, V: 20, T: 300, x: 0 },
    muestra: { b: 1 },
    mandos: [
      ['a', 'Moles de nitrógeno', 0, 4, 0.1, 'mol'],
      ['b', 'Moles de oxígeno', 0, 4, 0.1, 'mol'],
      ['V', 'Volumen', 5, 50, 0.1, 'L'],
      ['T', 'Temperatura', 100, 600, 1, 'K'],
    ],
    continuo: true,
    anima(E, dt) {
      E.x += dt * Math.sqrt(E.T / 300);
    },
    calcula(E) {
      const k = (R * E.T) / E.V,
        n = E.a + E.b;
      return { P: n * k, pa: E.a * k, pb: E.b * k, n, xa: n ? E.a / n : 0, d: (E.a * 28 + E.b * 32) / E.V };
    },
    etiqueta: s => `Presión de ${numero(s.P, 2)} atmósferas`,
    dibuja(s) {
      const w = 100 + s.V * 9.4,
        N = Math.round(s.a * 14),
        M = Math.round(s.b * 14),
        tri = (v, m) => {
          const q = ((v % (2 * m)) + 2 * m) % (2 * m);
          return q < m ? q : 2 * m - q;
        },
        b = (i, c) => {
          const vx = 60 + ((i * 37) % 90),
            vy = 60 + ((i * 53) % 90);
          return circ(50 + tri(i * 131 + s.x * vx, w - 26), 63 + tri(i * 89 + s.x * vy, 330), 9, c);
        },
        m = Math.min(1, s.P / 10);
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(36, 50, w, 356, '#fff', { trazo: TINTA, g: 6 }) +
        rect(36 + w - 4, 50, 16, 356, GRIS) +
        rect(36 + w + 12, 214, 40, 26, GRIS) +
        serie(N, i => b(i, AZUL)) +
        serie(M, i => b(i + 60, ROJO)) +
        texto(
          `${numero(s.V, 1)} L a ${numero(s.T, 0)} K (${s.T < 273 ? '−' : ''}${numero(Math.abs(s.T - 273), 0)} °C)`,
          40,
          450,
          23,
          TINTA,
          'start',
        ) +
        rect(690, 0, 270, 480, '#f8fafc', { op: 0.9 }) +
        texto('presión', 825, 60, 23, GRIS) +
        texto(`${numero(s.P, 2)} atm`, 825, 108, 40) +
        rect(740, 140, 60, 280, '#fff', { trazo: GRIS }) +
        rect(740, 420 - 280 * m * (s.P ? s.pa / s.P : 0), 60, 280 * m * (s.P ? s.pa / s.P : 0), AZUL) +
        rect(740, 420 - 280 * m, 60, 280 * m * (s.P ? s.pb / s.P : 0), ROJO) +
        texto('N₂', 820, 250, 22, AZUL, 'start') +
        texto(numero(s.pa, 2), 820, 278, 24, AZUL, 'start') +
        texto('O₂', 820, 340, 22, ROJO, 'start') +
        texto(numero(s.pb, 2), 820, 368, 24, ROJO, 'start') +
        texto(s.P > 10 ? 'más de 10 atm' : '0 a 10 atm', 770, 450, 18, GRIS)
      );
    },
    nota: 'Se toma R = 0,082 y 0 °C = 273 K.',
    panel: s => ({
      cifra: ['Presión total', `${numero(s.P, 2)} atm`],
      datos: [
        ['Fracción molar de N₂', numero(s.xa, 2)],
        ['Presión parcial de N₂', `${numero(s.pa, 2)} atm`],
        ['Presión parcial de O₂', `${numero(s.pb, 2)} atm`],
        ['Densidad', `${numero(s.d, 2)} g/L`],
      ],
    }),
    misiones: [
      [
        'Con un mol de gas a 273 K, encuentra el volumen que da 1 atmósfera.',
        'V = nRT : P.',
        '22,4 litros: el volumen molar en condiciones normales.',
        s => Math.abs(s.n - 1) < 1e-9 && s.T === 273 && Math.abs(s.P - 1) < 0.003,
      ],
      [
        'Prepara aire: 80 % de nitrógeno y 20 % de oxígeno a entre 0,98 y 1,02 atm.',
        'Cuatro moles de uno por cada mol del otro. Luego ajusta la presión.',
        'La presión parcial del oxígeno es de 0,2 atm.',
        s => Math.abs(s.xa - 0.8) < 1e-9 && s.P >= 0.98 && s.P <= 1.02,
      ],
      [
        'Con un volumen fijo de 20 L y 1 mol de nitrógeno, dobla la presión que había a 300 K.',
        'La presión es proporcional a la temperatura absoluta.',
        '600 K, que son 327 °C: no el doble de grados Celsius.',
        s => s.V === 20 && Math.abs(s.a - 1) < 1e-9 && !s.b && s.T === 600,
      ],
      [
        'Haz que el oxígeno llegue a 1,4 atm de presión parcial o más en una mezcla: es el límite de seguridad del buceo.',
        'Aprieta el volumen o añade oxígeno.',
        'Por encima, el oxígeno es tóxico para un buceador.',
        s => s.a > 0 && s.pb >= 1.4,
      ],
    ],
  },
};
