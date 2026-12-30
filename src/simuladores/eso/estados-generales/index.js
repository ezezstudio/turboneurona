import { TINTA, VERDE, ROJO, rect, circ, texto, serie, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: 'Francia, 1789',
  curso: '3.º',
  texto: 'Vota por estamentos o por cabezas y mira quién gana.',
  simulador: true,
  cursos: {
    3: [
      'La sociedad del Antiguo Régimen se dividía en estamentos. El clero y la nobleza tenían privilegios y casi no pagaban impuestos. El tercer estado, el resto de la población, los pagaba.',
      'En 1789, Francia estaba en la ruina. Luis XVI reunió los Estados Generales. Si se votaba por estamentos, había un voto para cada uno: siempre 2 contra 1. El tercer estado pidió votar por cabezas y, al no conseguirlo, se proclamó Asamblea Nacional.',
    ],
    mas3: [
      [
        'Lo que vino después',
        'En julio cayó la Bastilla. En agosto se aprobó la Declaración de los Derechos del Hombre y del Ciudadano. En 1791, Olympe de Gouges escribió la de las mujeres.',
      ],
      [
        'Cuántos eran',
        'El tercer estado era cerca del 98 % de la población. Tenía unos 580 diputados, casi tantos como los otros dos juntos.',
      ],
    ],
  },
  lab: {
    pestana: 'La votación',
    inicio: { v: 'est', c: 10, n: 5, t: 95 },
    muestra: { v: 'cab', c: 40, n: 20 },
    titular: {
      id: 'v',
      nombre: 'Forma de votar',
      opciones: [
        ['est', 'Por estamentos'],
        ['cab', 'Por cabezas'],
      ],
    },
    mandos: [
      ['c', 'Clero a favor de la reforma', 0, 100, 5, '%'],
      ['n', 'Nobleza a favor', 0, 100, 5, '%'],
      ['t', 'Tercer estado a favor', 0, 100, 5, '%'],
    ],
    calcula(E) {
      const N = [290, 270, 580],
        a = [E.c, E.n, E.t].map((p, i) => Math.round((N[i] * p) / 100)),
        s = a.reduce((x, y) => x + y, 0),
        e = [E.c, E.n, E.t].filter(p => p > 50).length;
      return { N, a, s, e, gana: E.v === 'est' ? e >= 2 : s > 570 };
    },
    etiqueta: s => `La reforma ${s.gana ? 'se aprueba' : 'se rechaza'}`,
    dibuja(s) {
      const n = ['Clero', 'Nobleza', 'Tercer estado'],
        c = ['#7c3aed', '#0369a1', '#b45309'],
        p = [s.c, s.n, s.t];
      let k = 0;
      const x0 = [60, 260, 470];
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        n
          .map((t, i) => {
            const m = Math.round(s.N[i] / 10),
              col = i === 2 ? 11 : 6;
            return (
              texto(t, x0[i] + col * 12 + (i === 2 ? 20 : 0), 44, 26, c[i]) +
              serie(m, j => {
                k++;
                return circ(
                  x0[i] + 12 + (j % col) * 27,
                  80 + Math.floor(j / col) * 30,
                  10,
                  j < (m * p[i]) / 100 ? c[i] : '#e2e8f0',
                  { trazo: c[i], g: 2 },
                );
              }) +
              texto(
                s.v === 'est' ? (p[i] > 50 ? '1 voto a favor' : '1 voto en contra') : `${s.a[i]} de ${s.N[i]}`,
                x0[i] + col * 12 + (i === 2 ? 20 : 0),
                290,
                22,
                p[i] > 50 || s.v === 'cab' ? VERDE : ROJO,
              )
            );
          })
          .join('') +
        rect(60, 340, 840, 40, '#fecaca') +
        rect(60, 340, 840 * (s.v === 'est' ? s.e / 3 : s.s / 1140), 40, VERDE) +
        segmento(480, 328, 480, 392, TINTA, 5) +
        texto(
          `${s.v === 'est' ? `${s.e} de 3 estamentos` : `${numero(s.s, 0)} de 1.140 diputados`}: ${s.gana ? 'se aprueba' : 'se rechaza'}`,
          480,
          440,
          30,
          s.gana ? VERDE : ROJO,
        )
      );
    },
    nota: 'Se vota que todos paguen impuestos. Los números de diputados están redondeados. Cada círculo son diez.',
    panel: s => ({
      lema: s.gana ? 'Reforma aprobada' : 'Reforma rechazada',
      datos: [
        ['A favor, en total', numero(s.s, 0)],
        ['Estamentos a favor', `${s.e} de 3`],
      ],
      texto:
        s.v === 'est'
          ? 'Un voto por estamento: el 98 % de la población vale lo mismo que el 0,5 %.'
          : 'Un voto por diputado.',
    }),
    misiones: [
      [
        'Vota por estamentos con clero y nobleza por debajo del 50 % y el tercer estado entero a favor. ¿Qué sale?',
        'Sube el tercer estado al 100 %.',
        'Se rechaza: dos contra uno. Esa era la trampa.',
        s => s.v === 'est' && s.t === 100 && s.c < 50 && s.n < 50,
      ],
      [
        'Con esos mismos votos, cambia la forma de votar para que se apruebe.',
        'Hace falta también algún apoyo de los otros dos.',
        'Muchos curas pobres y algunos nobles votaron con el tercer estado.',
        s => s.v === 'cab' && s.gana && s.c < 50 && s.n < 50,
      ],
      [
        'Consigue que se apruebe por estamentos con menos de la mitad de los diputados a favor.',
        'Gana en los dos estamentos pequeños por poco.',
        'Con otra regla, la minoría decide por todos.',
        s => s.v === 'est' && s.gana && s.s < 570,
      ],
      [
        'Por cabezas: apruébala con cero nobles a favor.',
        'El clero y el tercer estado, juntos, bastan.',
        'Eso fue lo que asustó a los privilegiados.',
        s => s.v === 'cab' && s.n === 0 && s.gana,
      ],
    ],
  },
};
