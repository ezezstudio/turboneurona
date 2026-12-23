import { GRIS, AZUL, NARANJA, rect, circ, linea, texto } from '../../../motor/trazos.js';
import { suena, calla, frecuencia } from '../../../motor/sonido.js';

const G = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'],
  FU = ['T', 'S', 'T', 'S', 'D', 'T', 'D'],
  CF = { T: '#0369a1', S: '#d97706', D: '#b91c1c' },
  NF = { T: 'tónica', S: 'subdominante', D: 'dominante' };
const ES = { M: [0, 2, 4, 5, 7, 9, 11], m: [0, 2, 3, 5, 7, 8, 11] },
  NO = ['do', 'do♯', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'sol♯', 'la', 'si♭', 'si'];
const ac = (g, m) => {
  const e = ES[m],
    b = m === 'm' ? -3 : 0;
  return [0, 2, 4].map(k => {
    const i = g + k;
    let v = e[i % 7] + 12 * Math.floor(i / 7);
    if (m === 'm' && g === 2 && k === 4) v = 10;
    return v + b;
  });
};
const voces = (L, m) => {
  let p = null;
  return L.map(g => {
    const a = ac(g, m),
      c = [];
    for (let i = -2; i < 3; i++) {
      const v = [0, 1, 2].map(k => a[(k + i + 6) % 3] + 12 * Math.floor((k + i) / 3)).sort((x, y) => x - y);
      if (v[0] >= -5 && v[2] <= 14) c.push(v);
    }
    const q = p
      ? c.reduce((x, y) =>
          y.reduce((s, v, i) => s + Math.abs(v - p[i]), 0) < x.reduce((s, v, i) => s + Math.abs(v - p[i]), 0) ? y : x,
        )
      : c[0];
    p = q;
    let ba = a[0] - 12;
    if (ba > -3) ba -= 12;
    return [ba, ...q];
  });
};
const cad = (a, b) =>
  a === 4 && b === 0
    ? 'Cadencia perfecta'
    : a === 3 && b === 0
      ? 'Cadencia plagal'
      : a === 4 && b === 5
        ? 'Cadencia rota'
        : b === 4 && a !== 4
          ? 'Semicadencia'
          : '';
const op = G.map((g, i) => [i, g]);

export default {
  titulo: 'Acordes, funciones y cadencias',
  curso: '1.º y 2.º',
  texto: 'Encadena acordes y escucha cómo termina una frase.',
  cursos: {
    1: [
      'Sobre cada nota de la escala se puede construir un acorde de tres notas. Se nombran con números romanos: I, II, III, IV, V, VI y VII.',
      'Cada uno tiene una función. La tónica (I, y también VI y III) da reposo. La subdominante (IV y II) se aleja. La dominante (V y VII) crea tensión y pide volver.',
      'Una cadencia es la forma de acabar una frase, como un punto o una coma. V–I es la perfecta: suena a final.',
    ],
    2: [
      'IV–I es la plagal, el «amén» de los himnos. V–VI es la rota: esperas el final y no llega. Si la frase se para en V, es una semicadencia.',
      'En modo menor, el V se hace mayor subiendo medio tono la séptima nota, la sensible. Por eso tira tanto hacia la tónica.',
      'Al enlazar acordes conviene que cada voz se mueva lo menos posible y evitar las quintas y octavas paralelas.',
    ],
    mas1: [['Cuatro acordes', 'I–V–VI–IV está en cientos de canciones de pop. Y muchos blues usan solo I, IV y V.']],
    mas2: [
      [
        'La cadencia andaluza',
        'VII, VI y V descendiendo desde el I menor. Es la base de mucho flamenco. Usa la séptima sin alterar.',
      ],
      [
        'La séptima de dominante',
        'Si al V se le añade una séptima, la tensión es aún mayor por el tritono entre la tercera y la séptima.',
      ],
    ],
  },
  lab: {
    pestana: 'La frase',
    inicio: { m: 'M', a: 0, b: 0, c: 0, d: 0, oye: 0 },
    muestra: { b: 3, c: 4, d: 0 },
    titular: {
      id: 'm',
      nombre: 'Tonalidad',
      opciones: [
        ['M', 'Do mayor'],
        ['m', 'La menor'],
      ],
    },
    mandos: [
      { id: 'a', nombre: 'Primer acorde', opciones: op },
      { id: 'b', nombre: 'Segundo', opciones: op },
      { id: 'c', nombre: 'Tercero', opciones: op },
      { id: 'd', nombre: 'Cuarto', opciones: op },
      {
        boton: 'Escuchar',
        icono: 'pi pi-volume-up',
        principal: true,
        hace: E => {
          calla();
          voces([E.a, E.b, E.c, E.d], E.m).forEach((v, i) =>
            suena(
              v.map(n => frecuencia(n)),
              { dura: i === 3 ? 1.8 : 0.85, retraso: i * 0.85 },
            ),
          );
          E.oye++;
        },
      },
      { boton: 'Parar', icono: 'pi pi-stop', hace: () => calla() },
    ],
    calcula(E) {
      const L = [E.a, E.b, E.c, E.d];
      return { L, V: voces(L, E.m), cd: cad(E.c, E.d) };
    },
    etiqueta: s => `${s.L.map(g => G[g]).join(', ')}. ${s.cd || 'Sin cadencia clara'}`,
    dibuja(s) {
      const Y = v => 345 - (v + 15) * 8,
        te = { T: 0, S: 1, D: 2 };
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        s.L.map((g, i) => {
          const x = 60 + i * 170,
            f = FU[g];
          return (
            rect(x, 20, 150, 78, CF[f], { r: 8 }) +
            texto(G[g], x + 75, 62, 36, '#fff') +
            texto(NF[f], x + 75, 87, 18, '#fff') +
            s.V[i]
              .map(
                (v, k) =>
                  rect(x, Y(v) - 8, 150, 17, k ? CF[f] : '#475569', { r: 4, op: k ? 0.75 : 1 }) +
                  texto(NO[(v + 24) % 12], x + 75, Y(v) + 6, 16, '#fff'),
              )
              .join('')
          );
        }).join('') +
        linea(
          s.L.map((g, i) => [135 + i * 170, 450 - te[FU[g]] * 36]),
          NARANJA,
          5,
        ) +
        s.L.map((g, i) => circ(135 + i * 170, 450 - te[FU[g]] * 36, 8, NARANJA)).join('') +
        texto('tensión', 50, 382, 18, NARANJA, 'start') +
        texto('reposo', 50, 474, 18, NARANJA, 'start') +
        texto('Termina con', 845, 200, 21, GRIS) +
        (s.cd
          ? texto(s.cd.split(' ')[0], 845, 246, s.cd === 'Semicadencia' ? 29 : 31, AZUL) +
            texto(s.cd.split(' ')[1] ?? '', 845, 284, 31, AZUL)
          : texto('nada claro', 845, 246, 28, GRIS))
      );
    },
    nota: 'En gris, la nota del bajo. En la menor se usa el sol sostenido en V y VII. Pulsa «Escuchar» para oír la frase.',
    panel: s => ({
      lema: s.cd || 'Sin cadencia clara',
      texto:
        {
          'Cadencia perfecta': 'De la tensión al reposo: suena a punto final.',
          'Cadencia plagal': 'Un final suave, sin la tensión de la dominante.',
          'Cadencia rota': 'Engaña: esperabas la tónica y llega el VI.',
          Semicadencia: 'Se queda en el aire, como una coma o una pregunta.',
        }[s.cd] ?? 'La frase no termina de cerrarse.',
      datos: s.L.map((g, i) => [`Acorde ${i + 1}`, `${G[g]}, ${NF[FU[g]]}`]),
    }),
    misiones: [
      [
        'Termina la frase con una cadencia perfecta y escúchala.',
        'La tensión máxima y, después, el reposo.',
        'V–I: el final más usado de la música occidental.',
        s => s.cd === 'Cadencia perfecta' && s.oye > 0,
      ],
      [
        'Haz una frase completa: reposo, alejamiento, tensión y reposo.',
        'Una función distinta en cada uno de los tres primeros.',
        'T–S–D–T: el esqueleto de miles de obras.',
        s => s.L.map(g => FU[g]).join('') === 'TSDT',
      ],
      [
        'Engaña a quien escucha con una cadencia rota.',
        'Después del V, un acorde que se parezca al I pero no lo sea.',
        'El VI comparte dos notas con el I.',
        s => s.cd === 'Cadencia rota',
      ],
      [
        'Consigue el «amén»: una cadencia plagal en la menor.',
        'Cambia la tonalidad. Se llega al I sin pasar por la dominante.',
        'Suena más dulce y menos rotunda.',
        s => s.cd === 'Cadencia plagal' && s.m === 'm',
      ],
      [
        'Escribe los cuatro acordes de cientos de canciones: I, V, VI y IV, en do mayor.',
        'Ponlos en ese orden.',
        'No acaba en reposo, y por eso puede dar vueltas sin fin.',
        s => s.L.join() === '0,4,5,3' && s.m === 'M',
      ],
    ],
  },
};
