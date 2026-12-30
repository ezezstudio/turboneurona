import { AZUL, ROJO, NARANJA, rect, circ, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const IS = {
  c: ['Carbono-14', 5730, 'años', 'β⁻', 'nitrógeno-14', 500],
  i: ['Yodo-131', 8.02, 'días', 'β⁻', 'xenón-131', 1],
  t: ['Tecnecio-99m', 6.01, 'horas', 'γ', 'tecnecio-99', 0.5],
  u: ['Uranio-238', 4468, 'millones de años', 'α', 'torio-234', 500],
};

export default {
  titulo: 'Desintegración radiactiva',
  curso: '2.º',
  texto: 'Deja pasar el tiempo y cuenta los núcleos que quedan.',
  simulador: true,
  cursos: {
    2: [
      'Algunos núcleos son inestables y se desintegran emitiendo radiación: alfa (un núcleo de helio), beta (un electrón o un positrón) o gamma (un fotón muy energético).',
      'No se puede saber cuándo se desintegrará un núcleo concreto, pero sí cuántos quedarán: N = N₀·e^(−λt). El periodo de semidesintegración es el tiempo en el que quedan la mitad: T½ = ln 2 : λ.',
      'La actividad, A = λ·N, es el número de desintegraciones por segundo. Se mide en becquerelios (Bq).',
    ],
    mas2: [
      [
        'Datar con carbono-14',
        'Los seres vivos renuevan su carbono. Al morir, el C-14 empieza a desaparecer. Midiendo lo que queda se sabe la edad, hasta unos 50.000 años.',
      ],
      [
        'Medicina',
        'El tecnecio-99m se usa en millones de gammagrafías: su periodo de seis horas da tiempo a hacer la prueba y desaparece pronto.',
      ],
      [
        'Energía de enlace',
        'Un núcleo pesa menos que sus piezas sueltas. Esa masa que falta es energía: E = Δm·c². De ahí sale la de fisión y la de fusión.',
      ],
    ],
  },
  lab: {
    pestana: 'La muestra',
    inicio: { q: 'c', t: 0, s: 0 },
    muestra: { t: 1.4 },
    titular: { id: 'q', nombre: 'Isótopo', opciones: Object.entries(IS).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['t', 'Tiempo, en periodos', 0, 8, 0.1, ''],
      {
        boton: 'Otra muestra',
        icono: 'pi pi-refresh',
        hace: E => {
          E.s = Math.floor(Math.random() * 1e6) + 1;
        },
      },
    ],
    calcula(E) {
      const T = IS[E.q][1],
        f = 2 ** -E.t;
      let n = 0;
      const v = Array.from({ length: 400 }, (_, i) => {
        let x = Math.imul(i + 1, 2654435761) ^ Math.imul(E.s + 7, 1597334677);
        x = Math.imul(x ^ (x >>> 15), 2246822519);
        x = Math.imul(x ^ (x >>> 13), 3266489917);
        const u = ((x ^ (x >>> 16)) >>> 0) / 4294967296,
          k = u < f;
        n += k;
        return k;
      });
      return { Tm: T, f, v, n, tt: E.t * T, la: Math.LN2 / T };
    },
    etiqueta: s => `Quedan ${s.n} de 400 núcleos después de ${numero(s.tt, 1)} ${IS[s.q][2]}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#f8fafc') +
      s.v.map((k, i) => circ(40 + (i % 20) * 20, 36 + Math.floor(i / 20) * 20, 8, k ? NARANJA : '#cbd5e1')).join('') +
      texto(`${s.n} sin desintegrar`, 230, 462, 26, '#c2410c') +
      grafica({
        x: 540,
        y: 30,
        w: 390,
        h: 320,
        ejeX: [0, 8, 1, 'periodos'],
        ejeY: [0, 100, 25, '% que queda'],
        curvas: [{ f: x => 100 * 2 ** -x, color: AZUL, g: 5 }],
        puntos: [
          [s.t, 100 * s.f, ROJO],
          [s.t, s.n / 4, NARANJA],
        ],
      }) +
      texto(`${numero(s.tt, s.tt < 100 ? 1 : 0)} ${IS[s.q][2]}`, 735, 448, 30),
    nota: 'Punto rojo: lo que dice la fórmula. Naranja: lo que ha salido en esta muestra de 400 núcleos.',
    panel: s => ({
      cifra: ['Queda', `${numero(s.f * 100, 1)} %`],
      datos: [
        ['Periodo', `${numero(s.Tm, 2)} ${IS[s.q][2]}`],
        ['Emite', IS[s.q][3]],
        ['Se convierte en', IS[s.q][4]],
      ],
      texto: 'Cada periodo, la mitad de los que quedan.',
    }),
    misiones: [
      [
        'Espera hasta que quede la octava parte.',
        'La mitad de la mitad de la mitad.',
        'Tres periodos.',
        s => s.t === 3,
      ],
      [
        'Un hueso tiene el 35 % del carbono-14 de un ser vivo. Encuentra su edad (entre 34 y 36 %).',
        'Entre uno y dos periodos.',
        'Unos 8.600 años: es del Neolítico.',
        s => s.q === 'c' && s.f > 0.34 && s.f < 0.36,
      ],
      [
        '¿Cuánto queda en el cuerpo del tecnecio de una gammagrafía al cabo de un día (entre 23 y 25 horas)?',
        'Un día son cuatro periodos.',
        'Solo un 6 %. Y, además, el cuerpo elimina una parte.',
        s => s.q === 't' && s.tt >= 23 && s.tt <= 25,
      ],
      [
        'La Tierra tiene unos 4.540 millones de años. Averigua qué parte del uranio-238 del principio queda.',
        'Casi un periodo.',
        'La mitad. Por eso sigue calentando el interior del planeta.',
        s => s.q === 'u' && s.tt > 4300 && s.tt < 4700,
      ],
    ],
  },
};
