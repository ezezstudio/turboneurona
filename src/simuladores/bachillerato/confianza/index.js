import { GRIS, AZUL, VERDE, ROJO, NARANJA, rect, circ, texto, segmento } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const Z = { 90: 1.645, 95: 1.96, 99: 2.576 },
  MU = 6.5,
  SG = 1.8;
const nrm = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
const saca = k => E => {
  const l = [];
  for (let i = 0; i < k; i++) l.push(nrm());
  E.m = [...E.m, ...l].slice(-100);
};
const F0 = [0.3, -0.8, 1.2, -0.2, 0.6, -2.2, 0.1, 1.5, -1.1, 0.4, -0.5, 0.9, 2.1, -0.3, -1.4, 0.7, 0, -0.9, 1.1, 0.2];

export default {
  titulo: 'Intervalos de confianza',
  curso: '2.º',
  texto: 'Saca muestras y cuenta cuántas veces aciertan con la media.',
  simulador: true,
  cursos: {
    2: [
      'Casi nunca se puede preguntar a toda la población. Se toma una muestra y se calcula su media, que no será exactamente la de la población. Por eso se da un intervalo: x̄ ± z·σ/√n.',
      'El nivel de confianza del 95 % quiere decir que, si repites el método muchas veces, cerca de 95 de cada 100 intervalos contienen la media verdadera. No dice que este en concreto la contenga con esa probabilidad.',
      'El error máximo admisible es E = z·σ/√n. Para reducirlo a la mitad hace falta una muestra cuatro veces mayor.',
    ],
    mas2: [
      ['El tamaño de la muestra', 'n = (z·σ/E)². Se redondea siempre hacia arriba.'],
      [
        'Proporciones',
        'En una encuesta electoral se usa p̂ ± z·√(p̂·q̂/n). Con 1.000 personas, el error ronda los 3 puntos.',
      ],
      [
        'Una muestra grande no arregla una mala',
        'Si solo preguntas a la salida de un gimnasio, da igual cuántas personas sean: la muestra está sesgada.',
      ],
    ],
  },
  lab: {
    pestana: 'Las muestras',
    inicio: { n: 25, c: 95, m: [] },
    muestra: { m: F0 },
    mandos: [
      ['n', 'Tamaño de cada muestra', 4, 400, 1, 'personas'],
      {
        id: 'c',
        nombre: 'Confianza',
        opciones: [
          [90, '90 %'],
          [95, '95 %'],
          [99, '99 %'],
        ],
      },
      { boton: 'Una muestra', icono: 'pi pi-play', hace: saca(1) },
      { boton: '20 muestras', icono: 'pi pi-forward', principal: true, hace: saca(20) },
      {
        boton: 'Borrar las muestras',
        icono: 'pi pi-trash',
        hace: E => {
          E.m = [];
        },
      },
    ],
    calcula(E) {
      const e = (Z[E.c] * SG) / Math.sqrt(E.n),
        l = E.m.map(z => MU + (z * SG) / Math.sqrt(E.n)),
        k = l.filter(x => Math.abs(x - MU) <= e).length;
      return { e, l, k, t: l.length };
    },
    etiqueta: s => `${s.k} de ${s.t} intervalos contienen la media`,
    dibuja(s) {
      const X = v => 60 + ((v - 3.5) / 6) * 640,
        h = Math.min(18, 400 / Math.max(1, s.t));
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        segmento(60, 440, 700, 440, GRIS, 3) +
        [4, 5, 6, 7, 8, 9].map(v => texto(v, X(v), 466, 19, GRIS)).join('') +
        s.l
          .map((x, i) => {
            const ok = Math.abs(x - MU) <= s.e,
              y = 24 + (i + 0.5) * h;
            return (
              segmento(
                Math.max(50, X(x - s.e)),
                y,
                Math.min(710, X(x + s.e)),
                y,
                ok ? AZUL : ROJO,
                Math.max(2, h * 0.35),
              ) + circ(X(x), y, Math.max(2, h * 0.3), ok ? AZUL : ROJO)
            );
          })
          .join('') +
        segmento(X(MU), 14, X(MU), 440, VERDE, 4) +
        texto('Aciertan', 830, 90, 24, GRIS) +
        texto(s.t ? `${s.k} de ${s.t}` : '—', 830, 140, 40, AZUL) +
        (s.t ? texto(`${numero((s.k / s.t) * 100, 0)} %`, 830, 186, 30) : '') +
        texto('Error máximo', 830, 270, 24, GRIS) +
        texto(`± ${numero(s.e, 2)} h`, 830, 316, 36, NARANJA) +
        texto('media real: 6,5 h', 830, 410, 21, VERDE)
      );
    },
    nota: 'Se miden las horas de sueño de adolescentes. Suponemos una media real de 6,5 horas y una desviación típica de 1,8. En la vida real, la línea verde no se ve.',
    panel: s => ({
      datos: [
        ['z', numero(Z[s.c], 3)],
        ['Error, z·σ/√n', `${numero(s.e, 3)} h`],
        ['Anchura del intervalo', `${numero(2 * s.e, 3)} h`],
        ['Fallan', s.t - s.k],
      ],
    }),
    misiones: [
      [
        'Saca 60 muestras o más con el 95 % de confianza. ¿Cuántas fallan?',
        'Los fallos salen en rojo.',
        'Alrededor de una de cada veinte. No están mal hechas: es el azar.',
        s => s.c === 95 && s.t >= 60,
      ],
      [
        'Pasa a una confianza del 99 % sin cambiar la muestra y mira la anchura.',
        'Cambia solo el nivel.',
        'Más seguridad cuesta un intervalo más ancho, es decir, menos preciso.',
        s => s.c === 99 && s.t > 0,
      ],
      [
        'Con el 95 %, consigue un error de 0,3 horas o menos con la muestra más pequeña posible.',
        'n = (1,96 · 1,8 : 0,3)².',
        '139 personas: 138,3 redondeado hacia arriba.',
        s => s.c === 95 && s.n === 139,
      ],
      [
        'Reduce el error a la mitad del que había al principio, con la misma confianza.',
        'Al principio eran 25 personas.',
        'Hacen falta 100: cuatro veces más.',
        s => s.c === 95 && s.n === 100,
      ],
    ],
  },
};
