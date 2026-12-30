import { TINTA, GRIS, AZUL, VERDE, ROJO, rect, circ, linea, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const SE = [1, 2, 3, 4, 5, 6];

export default {
  titulo: 'Planifica tu entrenamiento',
  curso: '1.º',
  texto: 'Reparte carga y descanso para llegar en forma.',
  simulador: true,
  cursos: {
    1: [
      'Al entrenar, el cuerpo se cansa y baja su nivel. Al descansar, se recupera y sube un poco por encima de donde estaba: es la supercompensación. Si el siguiente entrenamiento llega en ese momento, mejoras.',
      'La carga es el volumen por la intensidad. Principios básicos: que sea progresiva, continua, variada, adaptada a ti y específica para tu objetivo.',
      'Antes de una prueba se baja la carga una o dos semanas. El cansancio se va deprisa y la forma física, despacio: por eso ese día se rinde más.',
    ],
    mas1: [
      [
        'Cómo medirla',
        'Multiplica los minutos por el esfuerzo que has notado, del 0 al 10. Una hora con esfuerzo 6 son 360 unidades.',
      ],
      ['FITT', 'Frecuencia, intensidad, tiempo y tipo: las cuatro preguntas de cualquier plan.'],
      [
        'Señales de alarma',
        'Dormir mal, estar de mal humor, tener el pulso alto al despertar o bajar de rendimiento varias semanas: para y consulta con alguien profesional.',
      ],
    ],
  },
  lab: {
    pestana: 'El plan',
    inicio: { s1: 30, s2: 30, s3: 30, s4: 30, s5: 30, s6: 30 },
    muestra: { s1: 35, s2: 45, s3: 55, s4: 40, s5: 65, s6: 25 },
    mandos: SE.map(i => [`s${i}`, i === 6 ? 'Semana 6 (la prueba)' : `Semana ${i}`, 0, 100, 5, '']),
    calcula(E) {
      const W = SE.map(i => E[`s${i}`]);
      let f = 30,
        c = 30,
        mu = 0,
        so = 0;
      const F = [],
        C = [],
        R = [];
      W.forEach((w, i) => {
        for (let d = 0; d < 7; d++) {
          const k = w * [1.3, 0.8, 1.4, 0.6, 1.4, 1.5, 0][d];
          f += (k - f) / 42;
          c += (k - c) / 7;
          F.push(f);
          C.push(c);
          so = Math.max(so, c - f);
          R.push(50 + 1.2 * (f - 30) + 2 * Math.min(8, f - c) - 1.5 * Math.max(0, so - 35));
        }
        const a = i ? W[i - 1] : 30;
        if (w > a * 1.4 + 3) mu++;
      });
      return { W, F, C, R, fin: R[41], fo: f, can: c, mu, sob: Math.max(...F.map((v, i) => C[i] - v)) };
    },
    etiqueta: s => `Rendimiento el día de la prueba: ${numero(s.fin, 0)}`,
    dibuja(s) {
      const X = d => 70 + d * 14.6,
        Y = v => 420 - v * 2.35,
        l = (P, c, g, o) =>
          linea(
            P.map((v, i) => [X(i + 0.5), Y(Math.max(0, Math.min(115, v)))]),
            c,
            g,
            o,
          );
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        serie(
          6,
          i =>
            rect(X(i * 7) + 4, Y(s.W[i]), 94, s.W[i] * 2.35, i % 2 ? '#e2e8f0' : '#cbd5e1') +
            texto(i === 5 ? 'prueba' : `sem. ${i + 1}`, X(i * 7) + 51, 446, 19, GRIS),
        ) +
        serie(
          6,
          i =>
            segmento(70, Y(i * 20), 684, Y(i * 20), '#cbd5e1', 1) + texto(i * 20, 60, Y(i * 20) + 6, 17, GRIS, 'end'),
        ) +
        l(s.C, ROJO, 3, { guion: true }) +
        l(s.F, AZUL, 4) +
        l(s.R, VERDE, 6) +
        circ(X(41.5), Y(Math.max(0, Math.min(115, s.fin))), 10, VERDE, { trazo: '#fff', g: 3 }) +
        texto('rendimiento ese día', 820, 90, 21, GRIS) +
        texto(numero(s.fin, 0), 820, 152, 58, s.fin >= 60 ? VERDE : s.fin < 48 ? ROJO : TINTA) +
        texto('rendimiento', 820, 240, 23, VERDE) +
        texto('forma física', 820, 276, 23, AZUL) +
        texto('cansancio', 820, 312, 23, ROJO) +
        texto('barras: carga', 820, 348, 21, GRIS) +
        (s.mu ? texto(s.mu === 1 ? '1 salto brusco' : `${s.mu} saltos bruscos`, 820, 410, 24, ROJO) : '')
      );
    },
    nota: 'Carga de 0 a 100 sobre lo máximo que podrías hacer. Modelo sencillo de forma y cansancio: cada cuerpo responde de otra manera.',
    dice: s =>
      s.sob > 32
        ? 'Demasiado cansancio acumulado: riesgo de sobreentrenamiento.'
        : s.mu
          ? 'Hay una semana que sube más de un 40 % de golpe: es cuando llegan las lesiones.'
          : '',
    panel: s => ({
      datos: [
        ['Forma física al final', numero(s.fo, 0)],
        ['Cansancio al final', numero(s.can, 0)],
        [
          'Carga total',
          numero(
            s.W.reduce((a, b) => a + b, 0),
            0,
          ),
        ],
      ],
    }),
    misiones: [
      [
        'Mejora respecto al principio: llega a 60 o más el día de la prueba, sin saltos bruscos.',
        'Sube poco a poco y baja en la última semana.',
        'Progresión y descarga: las dos ideas de cualquier plan.',
        s => s.fin >= 60 && !s.mu,
      ],
      [
        'Mira qué pasa si dejas de entrenar: cuatro semanas a cero.',
        'Pon a cero cuatro semanas.',
        'La forma se pierde despacio, pero se pierde. Es la reversibilidad.',
        s => s.W.filter(w => !w).length >= 4,
      ],
      [
        'Comete el error clásico: entrena más de 80 la semana de la prueba y rinde menos de 50.',
        'Mucha carga justo al final.',
        'La forma está, pero el cansancio la tapa.',
        s => s.W[5] > 80 && s.fin < 50,
      ],
      [
        'Haz un plan de los buenos: 76 o más, sin saltos bruscos.',
        'Cargas altas en la cuarta y la quinta semana, y una sexta suave.',
        'Ondular la carga y descansar a tiempo da más que ir siempre al máximo.',
        s => s.fin >= 76 && !s.mu,
      ],
    ],
  },
};
