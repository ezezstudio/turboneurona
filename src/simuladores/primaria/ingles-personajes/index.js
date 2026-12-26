import { lamina } from '../../../motor/dibujo.js';
import {
  AZUL,
  GRIS,
  ROJO,
  TINTA,
  VERDE,
  camino,
  circ,
  elipse,
  linea,
  poli,
  rect,
  segmento,
  texto,
} from '../../../motor/trazos.js';

/* Cada rasgo: lo que se pregunta y cómo se contesta que sí y que no */
const RASGOS = {
  g: ['glasses', 'has got glasses', "hasn't got glasses", 'lleva gafas'],
  l: ['long hair', 'has got long hair', "hasn't got long hair", 'tiene el pelo largo'],
  h: ['a hat', 'has got a hat', "hasn't got a hat", 'lleva sombrero'],
  f: ['can fly', 'can fly', "can't fly", 'puede volar'],
  u: ['can play the guitar', 'can play the guitar', "can't play the guitar", 'sabe tocar la guitarra'],
};
/* Nombre, si se dice «she» o «he», rasgos, color de la camiseta y del pelo */
const GENTE = [
  ['Ana', 'she', 'gl', '#f43f5e', '#78350f'],
  ['Ben', 'he', 'hf', '#22c55e', '#b45309'],
  ['Eva', 'she', 'lf', '#a855f7', '#facc15'],
  ['Leo', 'he', 'ghu', '#0ea5e9', '#1e293b'],
  ['Mia', 'she', 'lhu', '#f97316', '#b91c1c'],
  ['Sam', 'he', 'gfu', '#eab308', '#1e293b'],
  ['Tom', 'he', 'u', '#14b8a6', '#facc15'],
  ['Zoe', 'she', 'glf', '#6366f1', '#7c2d12'],
].map(([nombre, quien, rasgos, ropa, pelo]) => ({ nombre, quien, rasgos, ropa, pelo }));
const ORDEN = [4, 1, 7, 6, 0, 3, 2, 5];
const X = i => 120 + (i % 4) * 240,
  Y = i => 120 + Math.floor(i / 4) * 240;
const tiene = (i, r) => GENTE[i].rasgos.includes(r);
const mayuscula = t => t[0].toUpperCase() + t.slice(1);

function persona(i, fuera, marca) {
  const { nombre, rasgos, ropa, pelo } = GENTE[i],
    x = X(i),
    y = Y(i),
    si = r => rasgos.includes(r);
  return (
    rect(x - 112, y - 112, 224, 224, fuera ? '#e2e8f0' : '#fff', {
      r: 6,
      trazo: marca ?? '#cbd5e1',
      g: marca ? 8 : 2,
    }) +
    `<g opacity="${fuera ? 0.25 : 1}" transform="translate(0 -13)">` +
    (si('f')
      ? camino(
          `M${x - 34} ${y + 50}Q${x - 112} ${y - 14} ${x - 98} ${y + 62}Q${x - 70} ${y + 86} ${x - 34} ${y + 66}Z`,
          '#bae6fd',
          { trazo: AZUL },
        ) +
        camino(
          `M${x + 34} ${y + 50}Q${x + 112} ${y - 14} ${x + 98} ${y + 62}Q${x + 70} ${y + 86} ${x + 34} ${y + 66}Z`,
          '#bae6fd',
          { trazo: AZUL },
        )
      : '') +
    (si('l') ? rect(x - 46, y - 40, 92, 96, pelo, { r: 18 }) : '') +
    rect(x - 38, y + 34, 76, 52, ropa, { r: 14 }) +
    circ(x, y - 12, 40, '#fcd9b6') +
    camino(
      `M${x - 41} ${y - 10}Q${x - 44} ${y - 58} ${x} ${y - 58}Q${x + 44} ${y - 58} ${x + 41} ${y - 10}Q${x + 24} ${y - 36} ${x} ${y - 36}Q${x - 24} ${y - 36} ${x - 41} ${y - 10}Z`,
      pelo,
    ) +
    circ(x - 15, y - 12, 4, TINTA) +
    circ(x + 15, y - 12, 4, TINTA) +
    camino(`M${x - 13} ${y + 8}Q${x} ${y + 18} ${x + 13} ${y + 8}`, 'none', { trazo: ROJO, g: 3 }) +
    (si('g')
      ? circ(x - 15, y - 12, 12, 'none', { trazo: TINTA }) +
        circ(x + 15, y - 12, 12, 'none', { trazo: TINTA }) +
        segmento(x - 3, y - 12, x + 3, y - 12, TINTA, 3)
      : '') +
    (si('h') ? rect(x - 54, y - 54, 108, 11, GRIS, { r: 4 }) + rect(x - 32, y - 92, 64, 40, GRIS, { r: 6 }) : '') +
    (si('u')
      ? segmento(x + 14, y + 60, x + 72, y + 22, '#78350f', 8) +
        circ(x + 8, y + 66, 18, '#d97706') +
        circ(x - 12, y + 78, 21, '#d97706') +
        circ(x - 4, y + 72, 7, '#78350f')
      : '') +
    '</g>' +
    texto(nombre, x, y + 106, 22, fuera ? GRIS : TINTA)
  );
}

export default {
  titulo: 'Who is it?',
  curso: '1.º a 4.º',
  texto: 'Pregunta en inglés cómo es el personaje secreto y descubre quién es.',
  cursos: {
    1: [
      '«She has got a hat» quiere decir que lleva un sombrero. «He can fly» quiere decir que puede volar.',
      '«She» es ella y «he» es él.',
    ],
    2: [
      "Para decir lo que alguien tiene se usa «has got»: She has got long hair. Si no lo tiene, «hasn't got».",
      "Para decir lo que alguien sabe o puede hacer se usa «can»: He can play the guitar. Si no puede, «can't».",
    ],
    3: [
      'Con I y you se dice «have got»: I have got glasses. Con he y she, «has got»: She has got glasses.',
      'Para preguntar, la primera palabra cambia de sitio: Has she got a hat? Can he fly?',
    ],
    4: [
      '«Can» es igual para todos: I can, you can, she can. Nunca lleva «s», y detrás va el verbo tal cual: She can fly.',
      "Las respuestas cortas repiten la primera palabra: Yes, she has. No, he can't.",
    ],
    mas3: [
      [
        'La mejor pregunta',
        'Pregunta algo que tenga más o menos la mitad de los que quedan. Así descartas a muchos con cualquier respuesta.',
      ],
    ],
    mas4: [
      [
        'Have got y have',
        '«I have got a dog» y «I have a dog» quieren decir lo mismo. La segunda es más corriente en Estados Unidos.',
      ],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    d.circulo(80, 44, 24, '#fcd9b6');
    d.caja(48, 22, 64, 7, GRIS, { r: 2 });
    d.caja(61, 2, 38, 22, GRIS, { r: 3 });
    for (const x of [70, 90]) d.circulo(x, 44, 8, '#fff', { trazo: TINTA, g: 2.5 });
    d.segmento(78, 44, 82, 44, TINTA, 2.5);
    d.traza('M70 58Q80 65 90 58', null, ROJO, 2.5);
    d.caja(52, 70, 56, 20, '#0ea5e9', { r: 8 });
    d.texto('?', 136, 44, 40, '#7c3aed');
  }),
  lab: {
    pestana: 'Clues',
    inicio: { ronda: 0, r: 'g', dichas: [], elegido: -1, hallados: 0, pocas: false },
    mandos: [
      { id: 'r', nombre: 'Ask', opciones: Object.entries(RASGOS).map(([k, v]) => [k, v[0]]) },
      {
        boton: s => s.pregunta,
        icono: 'pi pi-question-circle',
        principal: true,
        hace: E => {
          if (!E.dichas.includes(E.r)) E.dichas = [...E.dichas, E.r];
        },
        no: s => s.acierta || s.dichas.includes(s.r),
      },
      {
        boton: 'Otro personaje',
        icono: 'pi pi-refresh',
        hace: E => Object.assign(E, { ronda: E.ronda + 1, dichas: [], elegido: -1 }),
      },
    ],
    calcula({ ronda, r, dichas, elegido }) {
      const secreto = ORDEN[ronda % ORDEN.length],
        quien = GENTE[secreto].quien,
        quedan = GENTE.map((_, i) => i).filter(i => dichas.every(d => tiene(i, d) === tiene(secreto, d))),
        que = RASGOS[r][0],
        ella = 'the person';
      return {
        secreto,
        quedan,
        acierta: elegido === secreto,
        pregunta: r === 'f' || r === 'u' ? `${que.replace('can', `Can ${ella}`)}?` : `Has ${ella} got ${que}?`,
        pistas: dichas.map(d => {
          const si = tiene(secreto, d);
          return [`${mayuscula(quien)} ${RASGOS[d][si ? 1 : 2]}.`, `${si ? 'Sí' : 'No'} ${RASGOS[d][3]}.`];
        }),
      };
    },
    pulsa(E, x, y) {
      const secreto = ORDEN[E.ronda % ORDEN.length];
      if (E.elegido === secreto) return;
      E.elegido = Math.min(3, Math.floor(x / 240)) + (y > 240 ? 4 : 0);
      if (E.elegido !== secreto) return;
      E.hallados++;
      if (E.dichas.length === 2) E.pocas = true;
    },
    etiqueta: s => `Ocho personajes. Quedan ${s.quedan.length}: ${s.quedan.map(i => GENTE[i].nombre).join(', ')}`,
    dibuja: s =>
      rect(0, 0, 960, 480, '#ede9fe') +
      GENTE.map((_, i) => persona(i, !s.quedan.includes(i), i === s.elegido ? (s.acierta ? VERDE : ROJO) : null)).join(
        '',
      ),
    nota: 'Elige qué preguntas y pulsa el botón azul. Cuando sepas quién es, toca su dibujo.',
    dice: s =>
      s.acierta
        ? `Yes! It's ${GENTE[s.secreto].nombre}.`
        : s.elegido >= 0
          ? `No, it isn't ${GENTE[s.elegido].nombre}. Ask again.`
          : s.pistas.length
            ? s.pistas.at(-1)[0]
            : 'Who is it?',
    oye: s => s.pistas.map(p => p[0]).join(' ') || 'Who is it?',
    panel: s => ({
      lema: s.acierta ? `It's ${GENTE[s.secreto].nombre}!` : 'Who is it?',
      texto: s.pistas.length ? null : 'Todavía no hay pistas. Haz una pregunta.',
      datos: [...s.pistas, ['Quedan', `${s.quedan.length} de 8`]],
    }),
    misiones: [
      [
        'Haz una pregunta en inglés.',
        'Elige qué preguntar y pulsa el botón azul.',
        'Con cada respuesta se borran los que no pueden ser.',
        s => s.dichas.length > 0,
      ],
      [
        'Descubre al personaje secreto.',
        'Pregunta hasta que quede uno solo y tócalo.',
        'Has leído las pistas en inglés y has dado con él.',
        s => s.hallados >= 1,
      ],
      [
        'Descubre a alguien con solo dos preguntas.',
        'Mira primero cuántos tienen cada cosa. Si aun así quedan dos, prueba con uno.',
        'Las buenas preguntas dejan fuera a la mitad.',
        s => s.pocas,
      ],
      [
        'Descubre a tres personajes.',
        'Pulsa «Otro personaje» cuando aciertes.',
        'You can speak English!',
        s => s.hallados >= 3,
      ],
    ],
  },
};
