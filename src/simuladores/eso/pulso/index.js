import { TINTA, GRIS, ROJO, rect, camino, linea, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const Z = [
  ['Reposo', 0, '#94a3b8'],
  ['Muy suave', 50, '#7dd3fc'],
  ['Suave', 60, '#86efac'],
  ['Moderada', 70, '#fde047'],
  ['Intensa', 80, '#fdba74'],
  ['Máxima', 90, '#fca5a5'],
];

export default {
  titulo: 'Zonas de pulso',
  curso: '1.º a 4.º',
  texto: 'Entrena en la zona que toca según tu edad.',
  simulador: true,
  cursos: {
    1: [
      'El corazón late más deprisa cuando haces ejercicio, porque los músculos necesitan más oxígeno. Puedes contar tu pulso en la muñeca durante 15 segundos y multiplicar por 4.',
      'Tu frecuencia máxima se calcula, más o menos, restando tu edad a 220.',
    ],
    2: [
      'Según el porcentaje de tu máxima, trabajas una cosa u otra. Entre el 60 y el 70 % mejoras la resistencia y puedes hablar mientras corres. Por encima del 80 % te cansas pronto.',
    ],
    3: [
      'La fórmula de Karvonen tiene en cuenta el pulso en reposo: objetivo = reposo + porcentaje × (máxima − reposo).',
      'Con entrenamiento, el corazón se hace más fuerte: en reposo late menos veces.',
    ],
    4: [
      'En una sesión hay calentamiento, parte principal y vuelta a la calma. El ejercicio puede ser continuo o por intervalos: esfuerzo y recuperación.',
    ],
    mas3: [
      [
        'Es una aproximación',
        'La máxima de cada persona puede variar más de 10 pulsaciones respecto a la fórmula. Si te mareas o te duele el pecho, para y avisa.',
      ],
    ],
    mas4: [
      ['Cuánto moverse', 'La OMS recomienda una hora al día de actividad, de moderada a intensa, hasta los 17 años.'],
    ],
  },
  lab: {
    pestana: 'El entrenamiento',
    inicio: { ed: 14, re: 70, v: 0, p: 70, t: 0, h: [], va: false, z: 0 },
    muestra: { v: 9, p: 150, h: Array.from({ length: 60 }, (_, i) => 70 + 80 * (1 - Math.exp(-i / 18))) },
    mandos: [
      ['ed', 'Edad', 11, 70, 1, 'años'],
      ['re', 'Pulso en reposo', 50, 90, 1, 'ppm'],
      ['v', 'Velocidad', 0, 18, 1, 'km/h'],
      {
        boton: s => (s.va ? 'Pausa' : 'Correr'),
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.va = !E.va;
        },
      },
      {
        boton: 'Repetir',
        icono: 'pi pi-refresh',
        hace: E => {
          E.t = 0;
          E.p = E.re;
          E.h = [];
          E.va = false;
          E.z = 0;
        },
      },
    ],
    anima(E, dt) {
      if (!E.va) return;
      const M = 220 - E.ed,
        o = Math.min(M, E.re + ((M - E.re) * E.v) / 16);
      E.t += dt * 20;
      E.p += (o - E.p) * (1 - Math.exp((-dt * 20) / 45));
      const c = (E.p / M) * 100;
      E.z = c >= 60 && c < 80 ? E.z + dt * 20 : 0;
      if (E.h.length < E.t / 10) E.h = [...E.h, E.p].slice(-120);
    },
    calcula(E) {
      const M = 220 - E.ed,
        c = (E.p / M) * 100,
        i = Z.findLastIndex(z => c >= z[1]);
      return { M, pc: c, i, zo: Z[i][0] };
    },
    etiqueta: s => `Pulso de ${numero(s.p, 0)} por minuto, zona ${s.zo.toLowerCase()}`,
    dibuja(s) {
      const Y = p => 440 - (p - 40) * 2.35,
        X = 90;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        Z.map(([n, a, c], i) => {
          const y0 = Y(Math.max(40, (s.M * a) / 100)),
            y1 = Y(i < 5 ? Math.max(40, (s.M * Z[i + 1][1]) / 100) : s.M);
          return (
            rect(X, y1, 560, Math.max(0, y0 - y1), c, { op: 0.6 }) +
            (y0 - y1 > 24 ? texto(n, X + 550, (y0 + y1) / 2 + 7, 19, TINTA, 'end') : '')
          );
        }).join('') +
        [60, 100, 140, 180].map(v => texto(v, X - 10, Y(v) + 6, 19, GRIS, 'end')).join('') +
        (s.h.length > 1
          ? linea(
              s.h.map((p, i) => [X + i * 4.6, Y(p)]),
              ROJO,
              5,
            )
          : '') +
        texto(`${numero(s.p, 0)}`, 800, 170, 84, ROJO) +
        texto('pulsaciones por minuto', 800, 205, 20, GRIS) +
        camino(`M800 ${300 - 0}c-30 -34 -74 0 -44 36l44 44l44 -44c30 -36 -14 -70 -44 -36Z`, ROJO) +
        texto(`${numero(s.pc, 0)} % de tu máxima`, 800, 420, 24) +
        texto(`${Math.floor(s.t / 60)} min ${String(Math.floor(s.t % 60)).padStart(2, '0')} s`, 800, 60, 28)
      );
    },
    nota: 'El tiempo va veinte veces más deprisa. Es un modelo: tu cuerpo no sigue la fórmula al detalle y cada persona aguanta velocidades distintas.',
    dice: s =>
      [
        'Estás descansando.',
        'Buen calentamiento.',
        'Puedes hablar mientras corres.',
        'Respiras fuerte, pero aguantas.',
        'Solo podrás unos minutos.',
        'Al límite: unos segundos.',
      ][s.i],
    panel: s => ({
      lema: s.zo,
      datos: [
        ['Máxima teórica', `${s.M} ppm`],
        ['Zona del 60 al 80 %', `de ${numero(s.M * 0.6, 0)} a ${numero(s.M * 0.8, 0)}`],
        ['Con Karvonen, el 70 %', `${numero(s.re + 0.7 * (s.M - s.re), 0)} ppm`],
      ],
    }),
    misiones: [
      [
        'Calienta: lleva el pulso entre el 50 y el 60 % corriendo.',
        'Empieza despacio.',
        'El corazón tarda un par de minutos en ajustarse.',
        s => s.t > 20 && s.v > 0 && s.i === 1,
      ],
      [
        'Aguanta cinco minutos seguidos entre el 60 y el 80 %.',
        'Busca la velocidad y espera.',
        'Es la zona que mejora la resistencia.',
        s => s.z >= 300,
      ],
      [
        'Llega a la zona máxima.',
        'Aprieta mucho.',
        'Se aguanta muy poco. No hace falta para estar en forma.',
        s => s.va && s.i === 5,
      ],
      [
        'Pon 60 años y busca la velocidad que da la zona moderada (70 a 80 %).',
        'La máxima baja con la edad.',
        'A los 60, unas 112 a 128 pulsaciones.',
        s => s.ed === 60 && s.t > 60 && s.v > 0 && s.i === 3,
      ],
    ],
  },
};
