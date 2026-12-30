import { TINTA, GRIS, AZUL, VERDE, NARANJA, MORADO, rect, circ, texto, serie } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const azar = (i, k) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const rebota = (p, a, b) => {
  const l = b - a,
    q = (((p - a) % (2 * l)) + 2 * l) % (2 * l);
  return a + (q > l ? 2 * l - q : q);
};

export default {
  titulo: 'La velocidad de una reacción',
  curso: '3.º y 4.º',
  texto: 'Cambia la temperatura y la concentración, y cuenta los choques.',
  simulador: true,
  cursos: {
    3: [
      'Para que dos sustancias reaccionen, sus partículas tienen que chocar. Si hay más choques, la reacción va más deprisa.',
      'Se acelera subiendo la temperatura, poniendo más cantidad en el mismo sitio o partiendo el sólido en trozos pequeños.',
    ],
    4: [
      'No basta con chocar: hace falta una energía mínima, la energía de activación. Al calentar, más partículas llegan a ella.',
      'Un catalizador baja esa barrera y no se gasta. Las enzimas de tu cuerpo son catalizadores.',
    ],
    mas3: [['La nevera', 'El frío no mata a las bacterias, pero frena las reacciones que estropean la comida.']],
    mas4: [
      [
        'El catalizador del coche',
        'Lleva platino, paladio y rodio. Ayuda a convertir gases tóxicos en nitrógeno, agua y dióxido de carbono.',
      ],
    ],
  },
  lab: {
    pestana: 'La reacción',
    inicio: { t: 20, c: 30, cat: 0, x: 0, k: 0 },
    continuo: true,
    mandos: [
      ['t', 'Temperatura', 0, 100, 5, '°C'],
      ['c', 'Concentración', 10, 100, 10, '%'],
      {
        id: 'cat',
        nombre: 'Catalizador',
        opciones: [
          [0, 'Sin él'],
          [1, 'Con él'],
        ],
      },
      {
        boton: 'Repetir la reacción',
        icono: 'pi pi-refresh',
        hace: E => {
          E.x = 0;
        },
      },
    ],
    calcula(E) {
      const Ea = E.cat ? 38 : 50,
        K = Math.exp(((-Ea * 1000) / 8.314) * (1 / (E.t + 273) - 1 / 293)) * (E.cat ? 6 : 1),
        v = (K * E.c) / 30;
      return { v, tm: 40 / v };
    },
    anima(E, dt) {
      const Ea = E.cat ? 38 : 50,
        K = Math.exp(((-Ea * 1000) / 8.314) * (1 / (E.t + 273) - 1 / 293)) * (E.cat ? 6 : 1);
      E.x += (100 - E.x) * (1 - Math.exp((-dt * 0.017 * K * E.c) / 30));
      E.k += dt * Math.sqrt((E.t + 273) / 293);
    },
    etiqueta: s => `Reacción completada al ${numero(s.x, 0)} %`,
    dibuja(s) {
      const n = Math.round((s.c / 100) * 44) + 6;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(40, 40, 520, 390, `hsl(${200 - s.t * 1.8} 70% 95%)`, { trazo: TINTA, g: 5 }) +
        (s.cat ? serie(5, i => rect(70 + i * 100, 404, 60, 22, '#a78bfa', { trazo: MORADO })) : '') +
        serie(n, i => {
          const x = rebota(60 + azar(i, 1) * 480 + s.k * (azar(i, 2) - 0.5) * 360, 60, 540),
            y = rebota(60 + azar(i, 3) * 340 + s.k * (azar(i, 4) - 0.5) * 360, 60, 396),
            h = ((i + 0.5) / n) * 100 < s.x;
          return h ? circ(x - 8, y, 12, AZUL) + circ(x + 8, y, 12, NARANJA) : circ(x, y, 12, i % 2 ? AZUL : NARANJA);
        }) +
        texto('Producto', 760, 80, 24) +
        rect(620, 100, 280, 50, '#e2e8f0') +
        rect(620, 100, 2.8 * s.x, 50, VERDE) +
        texto(`${numero(s.x, 0)} %`, 760, 134, 26) +
        texto('Velocidad', 760, 220, 24) +
        texto(`× ${numero(s.v, s.v < 10 ? 2 : 0)}`, 760, 270, 46, AZUL) +
        texto('respecto a 20 °C, 30 % y sin catalizador', 760, 304, 17, GRIS) +
        texto(`Llega a la mitad en ${numero(s.tm, s.tm < 10 ? 1 : 0)} s`, 760, 370, 22)
      );
    },
    nota: 'Modelo simplificado: la energía de activación es de 50 kJ/mol, y de 38 con catalizador.',
    panel: s => ({
      cifra: ['Velocidad', `× ${numero(s.v, 2)}`],
      datos: [
        ['Temperatura', `${s.t} °C`],
        ['Concentración', `${s.c} %`],
        ['Catalizador', s.cat ? 'sí' : 'no'],
        ['Mitad del producto', `en ${numero(s.tm, 1)} s`],
      ],
      texto: 'Más velocidad no da más producto: da el mismo, pero antes.',
    }),
    misiones: [
      [
        'Dobla la velocidad cambiando solo la concentración.',
        'El doble de partículas, el doble de choques.',
        'Aquí la velocidad es proporcional a la concentración.',
        s => s.t === 20 && !s.cat && s.c === 60,
      ],
      [
        'Dobla la velocidad (entre 1,8 y 2,2) cambiando solo la temperatura.',
        'Prueba a subir unos 10 grados.',
        'Con unos 10 grados más, muchas reacciones van el doble de rápido.',
        s => s.c === 30 && !s.cat && s.v >= 1.8 && s.v <= 2.2,
      ],
      [
        'Con frío, a 5 °C o menos, y con poca concentración, el 30 % o menos, ve más rápido que al principio.',
        'Hay una ayuda que no es ni calor ni cantidad.',
        'El catalizador abre un camino con una barrera más baja.',
        s => s.t <= 5 && s.c <= 30 && s.v > 1,
      ],
      [
        'Llega al 95 % de producto.',
        'Acelera la reacción y espera.',
        'Cuando se acaban los reactivos, la reacción se para.',
        s => s.x >= 95,
      ],
    ],
  },
};
