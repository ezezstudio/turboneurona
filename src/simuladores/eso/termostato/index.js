import { AZUL, VERDE, ROJO, rect, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const sim = E => {
  const h = [],
    P = 2.6,
    k = 0.12,
    t = [];
  let T = 14,
    on = false,
    gasto = 0,
    camb = 0;
  for (let m = 0; m <= 1440; m += 5) {
    const H = m / 60,
      F = E.f + 5 * Math.sin(((H - 10) / 24) * 2 * Math.PI),
      obj = E.p && (H < 7 || H > 23) ? E.o - 4 : E.o,
      a = on;
    if (E.m === 'no') on = H < E.x;
    else on = on ? T < obj + E.d / 2 : T < obj - E.d / 2;
    if (a !== on) camb++;
    T += (((P * 1.6 * on - k * (T - F)) * 5) / 60) * 1;
    if (on) gasto += (5 / 60) * 2;
    h.push([H, T]);
    if (H >= 3) t.push(T);
  }
  return { h, gasto, camb, min: Math.min(...t), max: Math.max(...t) };
};

export default {
  titulo: 'Control automático',
  curso: '3.º y 4.º',
  texto: 'Calienta una casa con termostato y sin él, y compara.',
  simulador: true,
  cursos: {
    3: [
      'Un sistema automático tiene un sensor, un controlador y un actuador. En la calefacción: el termómetro, el termostato y la caldera.',
      'En un control de lazo abierto no se mira el resultado: la calefacción funciona unas horas y ya. En uno de lazo cerrado, el sensor informa y el sistema corrige.',
    ],
    4: [
      'La histéresis es la diferencia entre la temperatura a la que se enciende y a la que se apaga. Si es muy pequeña, la caldera arranca y para sin parar; si es muy grande, la temperatura baila.',
      'Bajar la temperatura de noche ahorra energía, porque se pierde menos calor.',
    ],
    mas3: [
      ['También en tu cuerpo', 'Sudar y tiritar es control de lazo cerrado: el cuerpo mide su temperatura y corrige.'],
    ],
    mas4: [['Un grado cuenta', 'Bajar un grado el termostato ahorra cerca del 7 % de la calefacción.']],
  },
  lab: {
    pestana: 'El control',
    inicio: { m: 'no', x: 8, o: 21, d: 2, f: 5, p: 0 },
    muestra: { m: 'si' },
    titular: {
      id: 'm',
      nombre: 'Control',
      opciones: [
        ['no', 'Con temporizador'],
        ['si', 'Con termostato'],
      ],
    },
    mandos: [
      ['x', 'Horas encendida desde medianoche', 0, 24, 1, 'h', s => s.m === 'no'],
      ['o', 'Temperatura elegida', 16, 26, 1, '°C', s => s.m === 'si'],
      ['d', 'Histéresis', 0.5, 6, 0.5, '°C', s => s.m === 'si'],
      {
        id: 'p',
        nombre: 'De noche',
        opciones: [
          [0, 'Igual'],
          [1, '4 grados menos'],
        ],
        si: s => s.m === 'si',
      },
      ['f', 'Temperatura media de fuera', -5, 15, 1, '°C'],
    ],
    calcula: sim,
    etiqueta: s => `En casa, entre ${numero(s.min, 1)} y ${numero(s.max, 1)} grados`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      grafica({
        x: 80,
        w: 840,
        h: 370,
        ejeX: [0, 24, 3, 'hora'],
        ejeY: [-10, 40, 10, '°C'],
        curvas: [
          ...(s.m === 'si'
            ? [
                {
                  pts: [
                    [0, s.o],
                    [24, s.o],
                  ],
                  color: VERDE,
                  guion: true,
                  g: 3,
                },
              ]
            : []),
          { f: h => s.f + 5 * Math.sin(((h - 10) / 24) * 2 * Math.PI), color: AZUL, g: 3 },
          { pts: s.h.map(([a, b]) => [a, Math.min(40, b)]), color: ROJO, g: 5 },
        ],
      }) +
      texto('en casa', 906, 60, 22, ROJO, 'end') +
      texto('en la calle', 906, 90, 22, AZUL, 'end'),
    nota: 'Es un modelo con una casa sencilla y una caldera de 2 kW. Las tres primeras horas no cuentan para la máxima y la mínima.',
    dice: s =>
      s.max - s.min < 3
        ? 'Temperatura estable.'
        : s.max > 28
          ? 'A ratos hace un calor insoportable.'
          : s.min < 14
            ? 'A ratos hace frío en casa.'
            : 'La temperatura baila bastante.',
    panel: s => ({
      datos: [
        ['Mínima', `${numero(s.min, 1)} °C`],
        ['Máxima', `${numero(s.max, 1)} °C`],
        ['Energía', `${numero(s.gasto, 1)} kWh`],
        ['Veces que arranca o para', s.camb],
      ],
      texto: s.m === 'si' ? 'Mide y corrige: lazo cerrado.' : 'Funciona a ciegas: lazo abierto.',
    }),
    misiones: [
      [
        'Con temporizador, consigue que la casa pase de 28 grados.',
        'Déjala muchas horas.',
        'Nadie mide, nadie corrige.',
        s => s.m === 'no' && s.max > 28,
      ],
      [
        'Con termostato, haz que la temperatura no se mueva más de 1,5 grados en todo el día.',
        'Baja la histéresis.',
        'Se consigue a cambio de arrancar muchas más veces.',
        s => s.m === 'si' && s.max - s.min <= 1.5,
      ],
      [
        'Con 21 grados elegidos, consigue menos de 12 arranques y paradas.',
        'Sube la histéresis.',
        'La caldera dura más, pero notarás los cambios.',
        s => s.m === 'si' && s.o === 21 && s.camb < 12,
      ],
      [
        'Con −5 grados fuera y 20 elegidos, gasta menos de 35 kWh.',
        'La casa pierde menos calor si de noche está menos caliente.',
        'Bajar la temperatura mientras duermes ahorra.',
        s => s.m === 'si' && s.f === -5 && s.o === 20 && s.gasto < 35,
      ],
    ],
  },
};
