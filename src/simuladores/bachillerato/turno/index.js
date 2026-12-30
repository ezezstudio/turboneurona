import { TINTA, GRIS, VERDE, ROJO, rect, circ, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'El turno de partidos',
  curso: '2.º',
  texto: 'Descubre cómo se ganaban las elecciones en la Restauración.',
  simulador: true,
  cursos: {
    2: [
      'La Restauración empezó en 1874 con Alfonso XII. Cánovas diseñó un sistema estable: dos partidos, el conservador (Cánovas) y el liberal (Sagasta), que se turnaban en el Gobierno.',
      'El orden era al revés que en una democracia: primero el rey cambiaba de Gobierno y después se hacían unas elecciones para fabricarle una mayoría. Los votos no decidían nada.',
      'El ministro de la Gobernación hacía el «encasillado», la lista de quién tenía que ganar. Los gobernadores civiles la pasaban a los caciques, que conseguían el resultado con favores, amenazas o trampas: el «pucherazo».',
    ],
    mas2: [
      [
        'Fuera del turno',
        'Republicanos, carlistas, socialistas (el PSOE es de 1879) y nacionalistas catalanes y vascos casi no tenían sitio. En las ciudades, el fraude era más difícil.',
      ],
      [
        'El Pacto del Pardo',
        'En 1885, al morir Alfonso XII, Cánovas y Sagasta acordaron turnarse para sostener la regencia de María Cristina.',
      ],
      [
        'El 98',
        'La pérdida de Cuba, Puerto Rico y Filipinas dio fuerza al regeneracionismo. Joaquín Costa describió el sistema como «oligarquía y caciquismo».',
      ],
    ],
  },
  lab: {
    pestana: 'Las elecciones',
    inicio: { g: 'co', c: 0, u: 20, s: 0, k: 0 },
    muestra: { g: 'li', c: 70, k: 1 },
    titular: {
      id: 'g',
      nombre: 'El rey llama a gobernar a los',
      opciones: [
        ['co', 'Conservadores'],
        ['li', 'Liberales'],
      ],
    },
    mandos: [
      ['c', 'Presión de los caciques', 0, 100, 5, '%'],
      ['u', 'Votantes que viven en ciudades', 5, 80, 5, '%'],
      {
        id: 's',
        nombre: 'Sufragio',
        opciones: [
          [0, 'Censitario'],
          [1, 'Universal masculino'],
        ],
      },
      {
        id: 'k',
        nombre: 'Pucherazo',
        opciones: [
          [0, 'No'],
          [1, 'Sí'],
        ],
      },
    ],
    calcula(E) {
      const b = E.s ? { co: 24, li: 28, re: 30, ot: 18 } : { co: 38, li: 38, re: 14, ot: 10 },
        f = Math.min(0.97, (E.c / 100) * (1 - (E.u / 100) * 0.85) + (E.k ? 0.22 * (1 - (E.u / 100) * 0.6) : 0)),
        M = E.g,
        O = M === 'co' ? 'li' : 'co',
        r = {};
      for (const k in b) r[k] = b[k] * (1 - f) + f * (k === M ? 70 : k === O ? 24 : 3);
      const e = {};
      let t = 0;
      for (const k in r) {
        e[k] = Math.round(r[k] ** 1.25);
        t += e[k];
      }
      let su = 0;
      for (const k in e) {
        e[k] = Math.round((e[k] / t) * 400);
        su += e[k];
      }
      e[M] += 400 - su;
      const w = Object.keys(b).reduce((a, k) => (b[k] > b[a] ? k : a));
      return {
        b,
        re: r,
        es: e,
        may: e[M] > 200,
        fal: Object.keys(b).reduce((a, k) => a + Math.abs(b[k] - r[k]), 0) / 2,
        gan: w,
        M,
        tur: e.co + e.li,
      };
    },
    etiqueta: s =>
      `${s.es.co} diputados conservadores, ${s.es.li} liberales, ${s.es.re} republicanos y ${s.es.ot} de otros`,
    dibuja(s) {
      const C = { co: '#1d4ed8', li: '#f59e0b', re: '#7e22ce', ot: '#64748b' },
        N = { co: 'Conservadores', li: 'Liberales', re: 'Republicanos', ot: 'Otros' };
      const L = Object.entries(s.es).flatMap(([k, v]) => Array(Math.round(v / 4)).fill(k)),
        fil = [15, 17, 20, 23, 25];
      const P = fil
        .flatMap((n, f) => Array.from({ length: n }, (_, i) => [Math.PI - (i / (n - 1)) * Math.PI, 110 + f * 26]))
        .sort((a, b) => b[0] - a[0]);
      return (
        rect(0, 0, 960, 480, '#faf7f2') +
        texto('El Congreso', 280, 44, 26) +
        P.map(([a, r], i) => circ(280 + r * Math.cos(a), 300 - r * Math.sin(a), 9.5, C[L[i]] ?? C[s.M])).join('') +
        texto(
          s.may ? 'El Gobierno tiene mayoría' : 'El Gobierno no tiene mayoría',
          280,
          356,
          25,
          s.may ? VERDE : ROJO,
        ) +
        Object.keys(N)
          .map(
            (k, i) =>
              circ(50 + (i % 2) * 290, 400 + Math.floor(i / 2) * 38, 10, C[k]) +
              texto(`${N[k]}: ${s.es[k]}`, 70 + (i % 2) * 290, 407 + Math.floor(i / 2) * 38, 22, TINTA, 'start'),
          )
          .join('') +
        texto('Lo que quería la gente', 780, 44, 23) +
        texto('y lo que salió', 780, 72, 23) +
        Object.keys(N)
          .map(
            (k, i) =>
              texto(N[k], 610, 124 + i * 84, 20, GRIS, 'start') +
              rect(610, 134 + i * 84, s.b[k] * 4, 18, C[k], { op: 0.4 }) +
              rect(610, 155 + i * 84, s.re[k] * 4, 18, C[k]) +
              texto(`${numero(s.b[k], 0)} %`, 618 + Math.max(s.b[k], s.re[k]) * 4, 147 + i * 84, 18, GRIS, 'start') +
              texto(`${numero(s.re[k], 0)} %`, 618 + Math.max(s.b[k], s.re[k]) * 4, 174 + i * 84, 18, TINTA, 'start'),
          )
          .join('')
      );
    },
    nota: 'Datos inventados para enseñar el mecanismo. El Congreso tenía unos 400 diputados. Color claro, lo que querían los votantes; oscuro, el resultado oficial.',
    panel: s => ({
      cifra: ['Votos cambiados', `${numero(s.fal, 0)} %`],
      datos: [
        ['Diputados del Gobierno', s.es[s.M]],
        ['Los dos partidos del turno', `${s.tur} de 400`],
      ],
      texto: s.fal > 25 ? 'El resultado se había decidido antes de votar.' : '',
    }),
    misiones: [
      [
        'Fabrica una mayoría para el Gobierno que ha elegido el rey: más de 200 diputados.',
        'Sin caciques no sale.',
        'Todos los gobiernos del turno ganaron sus elecciones.',
        s => s.es[s.M] > 200,
      ],
      [
        'Haz el turno: que con los mismos votantes gane el otro partido con más de 230.',
        'El rey llama a los liberales y los caciques cambian de lista.',
        'La gente no ha cambiado de idea: ha cambiado el encargo.',
        s => s.M === 'li' && s.es.li > 230,
      ],
      [
        'Es 1890 y ya votan todos los hombres. Comprueba si basta para acabar con el fraude: consigue la mayoría igualmente.',
        'Sufragio universal, con caciques o pucherazo.',
        'No bastó: la mayoría vivía en el campo y dependía del cacique.',
        s => s.s === 1 && s.es[s.M] > 200,
      ],
      [
        'Con esa misma presión de caciques o más (50 % o más), consigue que el Gobierno pierda la mayoría.',
        'Mueve a la gente a las ciudades y quita el pucherazo.',
        'En las ciudades el voto era más libre: ahí empezaron a ganar republicanos y socialistas.',
        s => s.s === 1 && s.c >= 50 && !s.may,
      ],
    ],
  },
};
