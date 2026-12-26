import { lamina } from '../../../motor/dibujo.js';
import {
  AZUL,
  CLARO,
  GRIS,
  NARANJA,
  ROJO,
  TINTA,
  circ,
  elipse,
  rect,
  segmento,
  serie,
  texto,
} from '../../../motor/trazos.js';
import { suena } from '../../../motor/sonido.js';

/* pulsos: partes del compás. div: en cuántas se divide cada una. unidad: la figura que vale un pulso */
const COMPASES = {
  24: {
    cifra: [2, 4],
    pulsos: 2,
    div: 2,
    nombre: 'Binario simple',
    unidad: 'negra',
    ejemplo: 'una marcha o una polca',
  },
  34: { cifra: [3, 4], pulsos: 3, div: 2, nombre: 'Ternario simple', unidad: 'negra', ejemplo: 'un vals o una jota' },
  44: {
    cifra: [4, 4],
    pulsos: 4,
    div: 2,
    nombre: 'Cuaternario simple',
    unidad: 'negra',
    ejemplo: 'casi todo el pop y el rock',
  },
  68: {
    cifra: [6, 8],
    pulsos: 2,
    div: 3,
    nombre: 'Binario compuesto',
    unidad: 'negra con puntillo',
    ejemplo: 'una giga irlandesa o muchas nanas',
  },
  98: {
    cifra: [9, 8],
    pulsos: 3,
    div: 3,
    nombre: 'Ternario compuesto',
    unidad: 'negra con puntillo',
    ejemplo: 'la «Cabalgata de las valquirias», de Wagner',
  },
};
const SECRETOS = [34, 68, 44, 24, 98];
/* Golpes de dos compases: [segundo, fuerza], con 2 el acento, 1 el pulso y 0 la subdivisión */
function golpes(c, tempo, sub) {
  const { pulsos, div } = COMPASES[c],
    dura = 60 / tempo;
  return Array.from({ length: pulsos * div * 2 }, (_, i) => {
    const enCompas = i % (pulsos * div);
    return [(i * dura) / div, enCompas === 0 ? 2 : enCompas % div === 0 ? 1 : 0];
  }).filter(g => sub || g[1]);
}
function toca(c, tempo, sub) {
  for (const [t, f] of golpes(c, tempo, sub))
    suena([[1400, 660, 990][f]], { dura: [0.04, 0.09, 0.16][f], retraso: 0.05 + t });
}
const X = (i, n) => 90 + (780 * (i + 0.5)) / n;

function figura(x, y, tipo, color) {
  const palo = segmento(x + 13, y - 4, x + 13, y - 76, color, 4);
  if (tipo === 'negra') return elipse(x, y, 15, 11, color) + palo;
  if (tipo === 'puntillo') return elipse(x, y, 15, 11, color) + palo + circ(x + 28, y - 4, 4.5, color);
  return elipse(x, y, 12, 9, color) + segmento(x + 10, y - 4, x + 10, y - 60, color, 3.5);
}

export default {
  titulo: 'Siente el compás',
  curso: '1.º a 3.º',
  texto: 'Escucha dónde cae el acento y averigua en qué compás está la música.',
  cursos: {
    1: [
      'El pulso es el latido de la música. El compás agrupa pulsos: cada cierto número hay uno más fuerte, el acento.',
      'Según cuántos pulsos hay entre acento y acento, el compás es binario (2), ternario (3) o cuaternario (4).',
    ],
    2: [
      'En los compases simples, el número de arriba dice cuántos pulsos hay, y el de abajo, qué figura vale uno: 4 es la negra y 8, la corchea.',
    ],
    3: [
      'Si cada pulso se divide en dos, el compás es simple. Si se divide en tres, es compuesto.',
      'En 6/8 caben seis corcheas, igual que en 3/4. La diferencia está en cómo se agrupan: dos grupos de tres en 6/8, tres grupos de dos en 3/4.',
      'El tempo es la velocidad del pulso y se mide en pulsaciones por minuto. Cambiar el tempo no cambia el compás.',
    ],
    mas1: [
      ['Palabras del tempo', 'Largo es muy lento; andante, como al caminar; allegro, rápido; presto, muy rápido.'],
    ],
    mas3: [
      [
        'Compases de amalgama',
        'Mezclan grupos distintos: 5/4 suele ser 3 + 2, y 7/8 puede ser 2 + 2 + 3. Son corrientes en la música de los Balcanes. En España, el zorcico vasco va en 5/8.',
      ],
      [
        'Síncopa',
        'Es un sonido que empieza en parte débil y se alarga sobre la fuerte. El acento se desplaza y da ganas de moverse.',
      ],
    ],
  },
  dibujo: lamina('#e0e7ff', d => {
    d.texto('3', 26, 32, 34, '#1e293b');
    d.texto('4', 26, 62, 34, '#1e293b');
    ['#dc2626', '#0369a1', '#0369a1'].forEach((c, i) => {
      const x = 62 + i * 34;
      d.circulo(x, 62, 9, c);
      d.segmento(x + 8, 60, x + 8, 20, c, 3);
    });
    d.segmento(50, 80, 74, 80, '#dc2626', 5);
  }),
  lab: {
    pestana: 'El compás',
    inicio: { c: '44', t: 90, sub: 's', sec: 0, oido: false, ok: 0, reloj: -1, intento: '', visto68: false },
    muestra: { c: '34' },
    titular: {
      id: 'c',
      nombre: 'Compás',
      opciones: ['24', '34', '44', '68', '98'].map(k => [k, COMPASES[k].cifra.join('/')]),
    },
    mandos: [
      ['t', 'Tempo', 50, 160, 5, 'pulsaciones por minuto'],
      {
        id: 'sub',
        nombre: 'Partes de cada pulso',
        opciones: [
          ['s', 'Se oyen'],
          ['n', 'No se oyen'],
        ],
      },
      {
        boton: 'Escuchar dos compases',
        icono: 'pi pi-volume-up',
        principal: true,
        hace: E => {
          toca(E.c, E.t, E.sub === 's');
          E.reloj = 0;
          if (E.c === '68') E.visto68 = true;
        },
      },
      {
        boton: 'Escuchar uno secreto',
        icono: 'pi pi-question-circle',
        hace: E => {
          toca(SECRETOS[E.sec], 90, true);
          E.oido = true;
          E.intento = '';
        },
      },
      {
        boton: s => `Es ${COMPASES[s.c].cifra.join('/')}`,
        icono: 'pi pi-check',
        si: s => s.oido,
        hace: E => {
          if (+E.c === SECRETOS[E.sec]) {
            E.ok++;
            E.sec = (E.sec + 1) % SECRETOS.length;
            E.oido = false;
            E.intento = 'si';
          } else E.intento = 'no';
        },
      },
    ],
    anima(E, dt) {
      if (E.reloj < 0) return;
      E.reloj += dt;
      if (E.reloj > (COMPASES[E.c].pulsos * 2 * 60) / E.t) E.reloj = -1;
    },
    calcula(E) {
      const q = COMPASES[E.c],
        partes = q.pulsos * q.div,
        ahora = E.reloj < 0 ? -1 : Math.floor((E.reloj * E.t * q.div) / 60) % partes;
      return { ...q, partes, ahora };
    },
    etiqueta: s => `Un compás de ${s.cifra.join(' por ')}: ${s.pulsos} pulsos, y el primero es el fuerte`,
    dibuja(s) {
      const pulso = Math.floor(s.ahora / s.div),
        n = s.partes;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        texto(s.cifra[0], 44, 100, 56) +
        texto(s.cifra[1], 44, 156, 56) +
        segmento(84, 122, 876, 122, CLARO, 3) +
        segmento(84, 62, 84, 176, TINTA, 4) +
        segmento(876, 62, 876, 176, TINTA, 4) +
        serie(s.pulsos, i => figura(X(i, s.pulsos), 136, s.div === 3 ? 'puntillo' : 'negra', i ? AZUL : ROJO)) +
        serie(s.pulsos, i => {
          const x = X(i, s.pulsos),
            si = s.ahora >= 0 && pulso === i;
          return (
            circ(x, 262, i ? 36 : 50, i ? AZUL : ROJO, { op: s.ahora < 0 || si ? 1 : 0.3 }) +
            texto(i + 1, x, 262 + 10, i ? 28 : 36, '#fff')
          );
        }) +
        serie(n, i => figura(X(i, n), 398, 'corchea', s.ahora === i ? NARANJA : GRIS)) +
        serie(s.pulsos, i => segmento(X(i * s.div, n) + 8, 338, X(i * s.div + s.div - 1, n) + 12, 338, GRIS, 9)) +
        texto(`Cada pulso se divide en ${s.div} partes`, 480, 452, 21, GRIS)
      );
    },
    nota: 'Da palmas en el círculo rojo. Es el pulso fuerte.',
    dice: s =>
      s.intento === 'si'
        ? '¡Eso es! Lo has reconocido de oído.'
        : s.intento === 'no'
          ? 'Ese no era. Escúchalo otra vez y cuenta de golpe fuerte a golpe fuerte.'
          : s.oido
            ? 'Elige un compás arriba y pulsa «Es…».'
            : `${s.nombre}. Lo llevan, por ejemplo, ${s.ejemplo}.`,
    panel: s => ({
      lema: s.nombre,
      datos: [
        ['Pulsos', s.pulsos],
        ['Vale un pulso', `una ${s.unidad}`],
        ['Cada pulso se divide en', s.div === 2 ? 'dos: simple' : 'tres: compuesto'],
        ['Reconocidos de oído', s.ok],
      ],
    }),
    misiones: [
      [
        'Pon el compás de un vals y escúchalo.',
        'Un, dos, tres; un, dos, tres.',
        '3/4: un pulso fuerte y dos suaves.',
        s => s.c === '34' && s.reloj >= 0,
      ],
      [
        'Escucha 6/8 y encuentra otro compás con seis corcheas.',
        'Escucha primero 6/8. Después busca un compás simple con seis partes y escúchalo.',
        '3/4 y 6/8 suman lo mismo, pero los acentos caen en sitios distintos.',
        s => s.visto68 && s.c === '34' && s.reloj >= 0,
      ],
      [
        'Escucha un compás binario a 120 pulsaciones por minuto, como una marcha.',
        'Dos pulsos, cada uno dividido en dos.',
        'Izquierda, derecha: el pie izquierdo pisa en el acento.',
        s => s.c === '24' && s.t === 120 && s.reloj >= 0,
      ],
      [
        'Reconoce de oído un compás secreto.',
        'Pulsa «Escuchar uno secreto». Cuenta los golpes hasta que vuelve el fuerte.',
        'Has encontrado el compás sin verlo escrito.',
        s => s.ok >= 1,
      ],
      [
        'Reconoce tres compases secretos.',
        'Si dudas entre simple y compuesto, cuenta cuántos golpes flojitos hay dentro de cada pulso.',
        '¡Buen oído! Prueba ahora con una canción que te guste.',
        s => s.ok >= 3,
      ],
    ],
  },
};
