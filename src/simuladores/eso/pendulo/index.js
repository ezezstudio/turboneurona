import { TINTA, GRIS, CLARO, AZUL, rect, circ, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const periodo = (l, g, a) => {
  const q = (a * Math.PI) / 180;
  return 2 * Math.PI * Math.sqrt(l / 100 / g) * (1 + (q * q) / 16 + (11 * q ** 4) / 3072);
};
const LUG = [
  ['9.8', 'La Tierra'],
  ['1.6', 'La Luna'],
  ['3.7', 'Marte'],
];

export default {
  titulo: 'El péndulo: haz tu experimento',
  curso: '2.º y 3.º',
  texto: 'Cambia una sola variable cada vez y descubre de cuál depende.',
  simulador: true,
  cursos: {
    2: [
      'Una hipótesis es una idea que se puede comprobar. Para comprobarla, cambia una sola cosa cada vez y deja las demás igual.',
      'El periodo es el tiempo que tarda el péndulo en ir y volver.',
    ],
    3: [
      'La variable que cambias es la independiente; la que mides, la dependiente, y las que no tocas, las controladas.',
      'El periodo solo depende de la longitud y de la gravedad: T = 2π√(L/g). No depende de la masa. Para cuadruplicar la longitud, se dobla el periodo.',
    ],
    mas3: [
      [
        'Medir mejor',
        'Cronometra diez oscilaciones y divide entre diez: el error de tu mano al parar el cronómetro se reparte.',
      ],
      ['Ángulos grandes', 'La fórmula vale para ángulos pequeños. A 60 grados, el periodo aumenta cerca de un 7 %.'],
    ],
  },
  lab: {
    pestana: 'El experimento',
    inicio: { l: 100, m: 200, a: 20, g: '9.8', t: 0, tabla: [] },
    continuo: true,
    titular: { id: 'g', nombre: 'Lugar', opciones: LUG },
    mandos: [
      ['l', 'Longitud', 20, 200, 5, 'cm'],
      ['m', 'Masa', 50, 500, 50, 'g'],
      ['a', 'Ángulo', 5, 60, 5, '°'],
      {
        boton: 'Apuntar la medida',
        icono: 'pi pi-plus',
        principal: true,
        hace: E => {
          E.tabla = [...E.tabla, { l: E.l, m: E.m, a: E.a, g: E.g, T: periodo(E.l, +E.g, E.a) }].slice(-5);
        },
      },
      {
        boton: 'Borrar la tabla',
        icono: 'pi pi-trash',
        no: s => !s.tabla.length,
        hace: E => {
          E.tabla = [];
        },
      },
    ],
    calcula: E => ({ T: periodo(E.l, +E.g, E.a), par: E.tabla.slice(-2) }),
    anima(E, dt) {
      E.t += dt;
    },
    etiqueta: s => `Péndulo de ${s.l} centímetros con un periodo de ${numero(s.T, 2)} segundos`,
    dibuja(s) {
      const q = ((s.a * Math.PI) / 180) * Math.cos((2 * Math.PI * s.t) / s.T),
        L = 60 + s.l * 1.5,
        x = 270 + L * Math.sin(q),
        y = 30 + L * Math.cos(q),
        r = 12 + Math.cbrt(s.m) * 2.2,
        q0 = (s.a * Math.PI) / 180;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(150, 16, 240, 14, GRIS) +
        segmento(270, 30, 270 + (L + 20) * Math.sin(q0), 30 + (L + 20) * Math.cos(q0), CLARO, 3, { guion: true }) +
        segmento(270, 30, 270, 30 + L + 20, CLARO, 3, { guion: true }) +
        segmento(270, 30, x, y, TINTA, 3) +
        circ(x, y, r, AZUL) +
        texto('longitud', 590, 60, 18, GRIS) +
        texto('masa', 690, 60, 18, GRIS) +
        texto('ángulo', 780, 60, 18, GRIS) +
        texto('periodo', 880, 60, 18, GRIS) +
        segmento(540, 74, 930, 74, GRIS, 2) +
        s.tabla
          .map((f, i) =>
            [
              [590, `${f.l} cm`],
              [690, `${f.m} g`],
              [780, `${f.a}°`],
              [880, `${numero(f.T, 2)} s`],
            ]
              .map(([a, t]) => texto(t, a, 110 + i * 44, 21, a === 880 ? AZUL : TINTA))
              .join(''),
          )
          .join('') +
        (s.tabla.length ? '' : texto('Tu tabla está vacía', 735, 130, 22, GRIS)) +
        texto(`periodo: ${numero(s.T, 2)} s`, 735, 420, 30, AZUL)
      );
    },
    nota: 'Cambia una cosa, apunta, y compara la fila nueva con la anterior.',
    dice: s => {
      const [a, b] = s.par;
      if (!b) return 'Apunta dos medidas para comparar.';
      const c = ['l', 'm', 'a', 'g'].filter(k => a[k] !== b[k]);
      return !c.length
        ? 'Las dos últimas medidas son iguales.'
        : c.length > 1
          ? 'Has cambiado varias cosas a la vez: no se sabe cuál ha influido.'
          : Math.abs(a.T - b.T) < 0.005
            ? 'Has cambiado una sola cosa y el periodo es el mismo.'
            : 'Has cambiado una sola cosa y el periodo ha cambiado.';
    },
    panel: s => ({
      cifra: ['Periodo', `${numero(s.T, 2)} s`],
      datos: [
        ['Longitud', `${s.l} cm`],
        ['Masa', `${s.m} g`],
        ['Ángulo', `${s.a}°`],
      ],
      texto: 'T = 2π√(L/g), para ángulos pequeños.',
    }),
    misiones: [
      [
        'Comprueba si influye la masa: apunta dos medidas en las que solo cambie ella.',
        'Apunta, cambia la masa y vuelve a apuntar.',
        'El periodo es el mismo. Las cosas pesadas y las ligeras caen igual, y aquí también se nota.',
        ({ par: [a, b] }) => b && a.m !== b.m && a.l === b.l && a.a === b.a && a.g === b.g,
      ],
      [
        'Ahora comprueba la longitud.',
        'Deja igual todo lo demás.',
        'A más longitud, más lento.',
        ({ par: [a, b] }) => b && a.l !== b.l && a.m === b.m && a.a === b.a && a.g === b.g,
      ],
      [
        'Haz un péndulo que marque segundos: 2 segundos por vuelta completa, en la Tierra.',
        'Mide cerca de un metro.',
        'Así son los de los relojes de pared grandes.',
        s => s.g === '9.8' && Math.abs(s.T - 2) < 0.015,
      ],
      [
        'Dobla el periodo: apunta dos medidas seguidas en las que la segunda dure el doble.',
        'No basta con el doble de longitud: prueba con cuatro veces más.',
        'El periodo va con la raíz cuadrada de la longitud.',
        ({ par: [a, b] }) => b && Math.abs(b.T / a.T - 2) < 0.03,
      ],
    ],
  },
};
