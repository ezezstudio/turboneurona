import { TINTA, GRIS, VERDE, ROJO, rect, texto, grafica, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const P = {
  pan: ['Barras de pan y precio', 1, 'barras', '€', x => 1.2 * x, 20, 25],
  obra: ['Obreros y días de obra', -1, 'obreros', 'días', x => 60 / x, 20, 60],
  viaje: ['Velocidad y horas de viaje', -1, 'km/h', 'horas', x => 600 / x, 120, 60],
  gas: ['Litros y kilómetros', 1, 'litros', 'km', x => 18 * x, 50, 1000],
  edad: ['Edad y estatura', 0, 'años', 'cm', x => 50 + 125 * (1 - Math.exp(-x / 7)), 20, 200],
};

export default {
  titulo: 'Directa o inversa',
  curso: '1.º y 2.º',
  texto: 'Cambia una magnitud y mira qué le pasa a la otra.',
  cursos: {
    1: [
      'Dos magnitudes son directamente proporcionales si, al doblar una, se dobla la otra. El cociente y : x es siempre el mismo.',
      'Un porcentaje también es una proporción: el 20 % son 20 de cada 100.',
    ],
    2: [
      'Son inversamente proporcionales si, al doblar una, la otra se queda en la mitad. El producto x · y es siempre el mismo.',
      'La gráfica de la directa es una recta que pasa por el cero. La de la inversa es una curva que baja: una hipérbola.',
    ],
    mas2: [
      [
        'Ni una cosa ni otra',
        'Que dos magnitudes crezcan a la vez no quiere decir que sean proporcionales. Con el doble de edad no mides el doble.',
      ],
    ],
  },
  lab: {
    pestana: 'Las magnitudes',
    inicio: { q: 'pan', x: 5, r: 0 },
    muestra: { q: 'obra', x: 8 },
    mandos: [
      { id: 'q', nombre: 'Situación', opciones: Object.entries(P).map(([k, v]) => [k, v[0]]) },
      ['x', 'Primera magnitud, en partes del máximo', 1, 10, 1, v => `${v} de 10`],
      {
        id: 'r',
        nombre: 'Para mí es',
        opciones: [
          [0, 'No lo sé'],
          [1, 'Directa'],
          [2, 'Inversa'],
          [3, 'Ninguna'],
        ],
      },
    ],
    calcula(E) {
      const [, tipo, ux, uy, f, mx] = P[E.q],
        x = (E.x * mx) / 10;
      return { tipo, ux, uy, f, X: x, Y: f(x), ok: E.r === { 1: 1, '-1': 2, 0: 3 }[tipo] };
    },
    etiqueta: s => `Con ${numero(s.X, 0)} ${s.ux}, ${numero(s.Y, 1)} ${s.uy}`,
    dibuja(s) {
      const [, , , , f, mx, my] = P[s.q],
        p = my / 5;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        grafica({
          x: 90,
          w: 480,
          h: 370,
          ejeX: [0, mx, mx / 5, s.ux],
          ejeY: [0, my, p, s.uy],
          curvas: [{ f: x => (x ? f(x) : s.tipo < 0 ? NaN : f(0)) }],
          puntos: [[s.X, s.Y, ROJO]],
        }) +
        texto(s.ux, 690, 70, 21, GRIS) +
        texto(s.uy, 850, 70, 21, GRIS) +
        segmento(620, 84, 930, 84, GRIS, 2) +
        [2, 4, 6, 8, 10]
          .map((i, k) => {
            const x = (i * mx) / 10;
            return (
              texto(numero(x, 0), 690, 120 + k * 42, 24, i === s.x ? ROJO : TINTA) +
              texto(numero(f(x), 1), 850, 120 + k * 42, 24, i === s.x ? ROJO : TINTA)
            );
          })
          .join('') +
        texto(`y : x = ${numero(s.Y / s.X, 2)}`, 770, 360, 24, s.tipo === 1 ? VERDE : GRIS) +
        texto(`x · y = ${numero(s.Y * s.X, 0)}`, 770, 400, 24, s.tipo === -1 ? VERDE : GRIS)
      );
    },
    nota: 'Mueve la primera magnitud y mira cuál de las dos cuentas de abajo no cambia nunca.',
    dice: s =>
      !s.r
        ? 'Prueba varios valores antes de decidir.'
        : s.ok
          ? 'Así es.'
          : 'Mira otra vez las dos cuentas: ¿cuál se queda fija?',
    panel: s => ({
      lema: P[s.q][0],
      datos: [
        [s.ux, numero(s.X, 1)],
        [s.uy, numero(s.Y, 1)],
        ['Cociente', numero(s.Y / s.X, 2)],
        ['Producto', numero(s.X * s.Y, 1)],
      ],
    }),
    misiones: [
      [
        'Decide cómo es la relación entre obreros y días.',
        'Con el doble de obreros, ¿el doble de días?',
        'Inversa: el producto siempre es 60.',
        s => s.q === 'obra' && s.ok,
      ],
      [
        'Decide la de los litros y los kilómetros.',
        'Divide kilómetros entre litros en dos casos.',
        'Directa: 18 kilómetros por litro.',
        s => s.q === 'gas' && s.ok,
      ],
      [
        'Decide la de la velocidad y las horas de viaje.',
        'Multiplica las dos magnitudes.',
        'Inversa: el producto es la distancia, 600 km.',
        s => s.q === 'viaje' && s.ok,
      ],
      [
        'Hay una que no es ni directa ni inversa. Encuéntrala y dilo.',
        'Las dos crecen, pero el cociente cambia.',
        'La edad y la estatura: crecer juntas no basta.',
        s => s.q === 'edad' && s.ok,
      ],
    ],
  },
};
