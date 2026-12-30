import { lamina } from '../../../motor/dibujo.js';
import { numero } from '../../../motor/lienzo.js';
import { AZUL, ROJO, flecha, gira, poli, rect, rotulo, segmento, serie, texto } from '../../../motor/trazos.js';

const X = cm => 80 + cm * 4,
  Y = 270;
const GENERO = {
  1: ['Primer género', 'El apoyo está en medio, como en unas tijeras o un balancín.'],
  2: ['Segundo género', 'La carga está en medio, como en una carretilla o un cascanueces. Siempre ahorra fuerza.'],
  3: [
    'Tercer género',
    'Tu fuerza está en medio, como en unas pinzas o en el antebrazo. Pide más fuerza, pero da recorrido y rapidez.',
  ],
};

export default {
  titulo: 'La ley de la palanca',
  curso: '2.º',
  texto: 'Mueve el apoyo, la carga y tu fuerza, y calcula cuánta fuerza hace falta.',
  simulador: true,
  cursos: {
    2: [
      'Una palanca es una barra que gira sobre un punto de apoyo. La fuerza que haces se llama potencia, P. La carga que quieres mover es la resistencia, R.',
      'El brazo es la distancia desde la fuerza hasta el apoyo. La palanca está en equilibrio cuando P × brazo de P = R × brazo de R.',
      'Con un brazo cuatro veces mayor, necesitas cuatro veces menos fuerza. No es gratis: tu mano recorre cuatro veces más distancia.',
    ],
    mas2: [
      [
        'Ventaja mecánica',
        'Es la carga dividida entre la fuerza que la equilibra. Si vale 4, levantas 400 N con 100 N.',
      ],
      [
        'Newtons y kilos',
        'La fuerza se mide en newtons. En la Tierra, un kilo pesa unos 9,8 N. Una carga de 600 N son unos 61 kilos.',
      ],
      [
        'Lo que no cuenta el modelo',
        'La barra no pesa y no se dobla, y las fuerzas son perpendiculares a ella. En una real hay que sumar su propio peso.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.segmento(12, 70, 148, 40, '#92400e', 7);
    d.figura(
      [
        [56, 62],
        [42, 86],
        [70, 86],
      ],
      '#475569',
    );
    d.caja(12, 36, 30, 28, '#dc2626', { r: 2 });
    d.segmento(138, 8, 138, 24, '#0369a1', 6);
    d.figura(
      [
        [138, 36],
        [128, 22],
        [148, 22],
      ],
      '#0369a1',
    );
  }),
  lab: {
    pestana: 'La barra',
    inicio: { a: 100, r: 40, p: 160, R: 400, P: 100 },
    muestra: { a: 60, r: 20, p: 180, R: 600, P: 200 },
    mandos: [
      ['P', 'Tu fuerza, P', 0, 1000, 10, 'N'],
      ['R', 'Carga, R', 100, 1000, 50, 'N'],
      ['a', 'Sitio del apoyo', 0, 200, 10, 'cm'],
      ['r', 'Sitio de la carga', 0, 200, 10, 'cm'],
      ['p', 'Sitio de tu fuerza', 0, 200, 10, 'cm'],
    ],
    calcula({ a, r, p, R, P }) {
      const bp = Math.abs(p - a),
        br = Math.abs(r - a),
        hace = P * bp,
        pide = R * br;
      const medio = [a, r, p].sort((x, y) => x - y)[1],
        distintos = new Set([a, r, p]).size === 3;
      return {
        bp,
        br,
        hace,
        pide,
        distintos,
        genero: !distintos ? 0 : medio === a ? 1 : medio === r ? 2 : 3,
        justa: bp ? pide / bp : null,
        igual: distintos && hace === pide,
        sube: hace > pide,
      };
    },
    etiqueta: s =>
      `Una palanca con la carga a ${s.br} centímetros del apoyo y la fuerza a ${s.bp}. ${s.igual ? 'En equilibrio' : s.sube ? 'La carga sube' : 'La carga no se levanta'}`,
    dibuja(s) {
      const carga = s.r < s.a ? -1 : 1,
        /* La carga baja hacia su lado; si gana la fuerza, al revés */
        giro = s.igual || !s.distintos ? 0 : (s.sube ? -5 : 5) * carga,
        abajo = s.genero === 1;
      const barra =
        rect(X(0) - 6, Y - 8, 812, 16, '#b45309', { r: 5 }) +
        serie(21, i => segmento(X(i * 10), Y - 8, X(i * 10), Y - (i % 5 ? 1 : 5) + 4, '#fde68a', 2)) +
        rect(X(s.r) - 38, Y - 8 - 66, 76, 66, ROJO, { r: 4 }) +
        texto(`${s.R} N`, X(s.r), Y - 34, 20, '#fff') +
        (s.P
          ? abajo
            ? flecha(X(s.p), Y - 34 - Math.min(150, 40 + s.P / 6), X(s.p), Y - 12, AZUL, 9)
            : flecha(X(s.p), Y + 26 + Math.min(52, 30 + s.P / 40), X(s.p), Y + 14, AZUL, 9)
          : '');
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(0, 350, 960, 130, '#e7e5e4') +
        poli(
          [
            [X(s.a), Y + 8],
            [X(s.a) - 40, 350],
            [X(s.a) + 40, 350],
          ],
          '#475569',
        ) +
        gira(giro, X(s.a), Y, barra) +
        rotulo(
          `P = ${s.P} N`,
          Math.max(80, Math.min(880, X(s.p))),
          abajo ? Y - 60 - Math.min(150, 40 + s.P / 6) : 60,
          22,
          AZUL,
        ) +
        segmento(X(s.a), 392, X(s.r), 392, ROJO, 5) +
        segmento(X(s.a), 436, X(s.p), 436, AZUL, 5) +
        rotulo(`brazo de R: ${s.br} cm`, Math.max(120, Math.min(840, (X(s.a) + X(s.r)) / 2)), 384, 19, ROJO) +
        rotulo(`brazo de P: ${s.bp} cm`, Math.max(120, Math.min(840, (X(s.a) + X(s.p)) / 2)), 464, 19, AZUL)
      );
    },
    nota: 'La barra mide 2 m. Si el apoyo no está en medio, la fuerza empuja hacia arriba.',
    dice: s =>
      !s.distintos
        ? 'Pon el apoyo, la carga y la fuerza en tres sitios distintos.'
        : s.igual
          ? 'Equilibrio: los dos productos son iguales.'
          : s.sube
            ? 'Tu fuerza gana: la carga sube.'
            : `La carga gana. Harían falta ${numero(s.justa)} N para igualarla.`,
    panel: s => ({
      lema: s.genero ? GENERO[s.genero][0] : 'No es una palanca',
      texto: s.genero ? GENERO[s.genero][1] : 'Dos cosas coinciden en el mismo punto.',
      datos: [
        ['P × su brazo', `${s.P} × ${s.bp} = ${numero(s.hace)}`],
        ['R × su brazo', `${s.R} × ${s.br} = ${numero(s.pide)}`],
        ['Fuerza que equilibra', s.genero ? `${numero(s.justa)} N` : 'sin definir'],
        ['Ventaja mecánica', s.genero ? `× ${numero(s.bp / s.br, 2)}` : 'sin definir'],
      ],
    }),
    misiones: [
      [
        'Equilibra la palanca sin mover nada: solo cambia tu fuerza.',
        '400 × 60 tiene que ser igual a P × 60.',
        'Con brazos iguales, las fuerzas son iguales.',
        s => s.igual && s.a === 100 && s.r === 40 && s.p === 160 && s.R === 400,
      ],
      [
        'Levanta 800 N con 200 N o menos.',
        'Acerca el apoyo a la carga y aléjate tú.',
        'Tu brazo es al menos cuatro veces mayor. «Dadme un punto de apoyo y moveré el mundo», se cuenta que dijo Arquímedes.',
        s => s.genero && s.sube && s.R >= 800 && s.P <= 200,
      ],
      [
        'Construye una carretilla en equilibrio.',
        'El apoyo es la rueda, en un extremo. La carga va en medio.',
        'Segundo género: tu fuerza siempre es menor que la carga.',
        s => s.genero === 2 && s.igual,
      ],
      [
        'Construye una palanca de tercer género en equilibrio.',
        'Tu fuerza va entre el apoyo y la carga.',
        'Haces más fuerza que la carga. A cambio, la punta se mueve mucho: así funciona tu brazo.',
        s => s.genero === 3 && s.igual,
      ],
      [
        'Consigue una ventaja mecánica de 9 o más, con la carga levantada.',
        'La barra mide 200 cm. Deja solo 20 cm, o 10, para la carga.',
        'Pero para subir la carga 1 cm, tu mano recorre 9 cm o más.',
        s => s.genero && s.sube && s.bp >= 9 * s.br,
      ],
    ],
  },
};
