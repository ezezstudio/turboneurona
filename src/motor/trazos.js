/* Dibujos SVG escritos como texto, para los laboratorios.

   Cada función devuelve un trozo de SVG. Un dibujo es la suma de esos trozos, de atrás hacia delante:

     rect(0, 0, 960, 480, '#f8fafc') + circ(480, 240, 60, AZUL) + texto('Hola', 480, 248, 24, '#fff')

   El lienzo mide 960 de ancho; el (0, 0) está arriba a la izquierda y la y crece hacia abajo.
   Casi todas aceptan al final unas opciones: { trazo: color del borde, g: grosor, r: radio de las esquinas,
   op: opacidad de 0 a 1, guion: true o '10 8' }.
   Se ven todas funcionando en la página /componentes/. */

export const TINTA = '#1e293b';
export const GRIS = '#475569';
export const CLARO = '#cbd5e1';
export const AZUL = '#0369a1';
export const VERDE = '#15803d';
export const ROJO = '#dc2626';
export const NARANJA = '#d97706';
export const MORADO = '#7c3aed';
export const AGUA = '#7dd3fc';
/* Para dar un color distinto a cada elemento de una serie */
export const COLORES = [AZUL, NARANJA, VERDE, MORADO, ROJO, '#0f766e', '#be185d', '#854d0e'];

const redondea = valor => Math.round(valor * 100) / 100;
const punto = ([x, y]) => `${redondea(x)} ${redondea(y)}`;

/* Los signos < y & no pueden ir tal cual en un SVG, y los espacios seguidos se perderían */
const limpia = t =>
  String(t)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/ {2,}/g, espacios => '\u00a0'.repeat(espacios.length));

function atributos({ trazo, g = 3, r, op, guion } = {}) {
  let salida = '';
  if (trazo) salida += ` stroke="${trazo}" stroke-width="${g}"`;
  if (r) salida += ` rx="${r}"`;
  if (op !== undefined) salida += ` opacity="${op}"`;
  if (guion) salida += ` stroke-dasharray="${guion === true ? '10 8' : guion}"`;
  return salida;
}

/** Rectángulo, desde su esquina de arriba a la izquierda. */
export const rect = (x, y, ancho, alto, color = 'none', opciones) =>
  `<rect x="${redondea(x)}" y="${redondea(y)}" width="${redondea(Math.max(0, ancho))}" height="${redondea(Math.max(0, alto))}" fill="${color}"${atributos(opciones)}/>`;

/** Círculo, desde su centro. */
export const circ = (x, y, radio, color = 'none', opciones) =>
  `<circle cx="${redondea(x)}" cy="${redondea(y)}" r="${redondea(Math.max(0, radio))}" fill="${color}"${atributos(opciones)}/>`;

/** Elipse, desde su centro, con su radio horizontal y el vertical. */
export const elipse = (x, y, radioX, radioY, color = 'none', opciones) =>
  `<ellipse cx="${redondea(x)}" cy="${redondea(y)}" rx="${redondea(Math.max(0, radioX))}" ry="${redondea(Math.max(0, radioY))}" fill="${color}"${atributos(opciones)}/>`;

/** Forma libre, con las órdenes de `path` de SVG: 'M10 10L50 50Z'. */
export const camino = (ordenes, color = 'none', opciones) =>
  `<path d="${ordenes}" fill="${color}" stroke-linejoin="round" stroke-linecap="round"${atributos(opciones)}/>`;

/** Polígono relleno: poli([[x, y], [x, y], [x, y]], color). */
export const poli = (puntos, color = 'none', opciones) => camino(`M${puntos.map(punto).join('L')}Z`, color, opciones);

/** Línea que pasa por varios puntos: linea([[x, y], …], color, grosor). */
export const linea = (puntos, color = GRIS, grosor = 3, opciones) =>
  camino(`M${puntos.map(punto).join('L')}`, 'none', { trazo: color, g: grosor, ...opciones });

/** Línea recta de (x1, y1) a (x2, y2). */
// prettier-ignore
export const segmento = (x1, y1, x2, y2, color, grosor, opciones) =>
  linea([[x1, y1], [x2, y2]], color, grosor, opciones);

/* En el móvil los rótulos aumentan (`--crece`, en estilo.css): hasta 1,45 los pequeños, y nada los que
   ya son grandes o se saldrían del dibujo. */
function crece(t, x, cuerpo, ancla) {
  const sitio = { start: 956 - x, end: x - 4, middle: 2 * Math.min(x - 4, 956 - x) }[ancla];
  const anchura = String(t).length * cuerpo * 0.57;
  return redondea(Math.max(1, Math.min(1.45, 26 / cuerpo, sitio / anchura)));
}

/** Rótulo. (x, y) es su línea de base; `ancla` dice qué punto está en x: 'start', 'middle' o 'end'. */
export const texto = (t, x, y, cuerpo = 20, color = TINTA, ancla = 'middle') =>
  `<text x="${redondea(x)}" y="${redondea(y)}" font-size="${cuerpo}" font-weight="700" fill="${color}" text-anchor="${ancla}" style="--crece:${crece(t, x, cuerpo, ancla)}">${limpia(t)}</text>`;

/** Rótulo con halo blanco, para escribir encima de una gráfica. */
export const rotulo = (...datos) =>
  texto(...datos).replace('<text', '<text paint-order="stroke" stroke="#fff" stroke-width="5" stroke-linejoin="round"');

/** Flecha de (x1, y1) a (x2, y2), con un rótulo opcional en la punta. Si es muy corta, no se dibuja. */
export function flecha(x1, y1, x2, y2, color = AZUL, grosor = 5, rotulo = '') {
  const largo = Math.hypot(x2 - x1, y2 - y1);
  if (largo < 4) return '';
  /* (u, v) es la dirección; la perpendicular es (−v, u) */
  const u = (x2 - x1) / largo;
  const v = (y2 - y1) / largo;
  const punta = Math.min(grosor * 3.2, largo);
  const ala = punta * 0.55;
  const base = [x2 - u * punta, y2 - v * punta];
  const triangulo = [
    [x2, y2],
    [base[0] - v * ala, base[1] + u * ala],
    [base[0] + v * ala, base[1] - u * ala],
  ];
  const ancla = u > 0.4 ? 'start' : u < -0.4 ? 'end' : 'middle';
  return (
    segmento(x1, y1, x2 - u * punta * 0.8, y2 - v * punta * 0.8, color, grosor) +
    poli(triangulo, color) +
    (rotulo ? texto(rotulo, x2 + u * 22, y2 + v * 22 + 7, 20, color, ancla) : '')
  );
}

/** Trozo de tarta entre dos ángulos, en grados, desde arriba y en el sentido del reloj. */
export function sector(x, y, radio, desde, hasta, color, opciones) {
  if (hasta - desde >= 359.99) return circ(x, y, radio, color, opciones);
  const borde = grados => {
    const a = (grados * Math.PI) / 180;
    return punto([x + radio * Math.sin(a), y - radio * Math.cos(a)]);
  };
  const largo = hasta - desde > 180 ? 1 : 0;
  return camino(`M${punto([x, y])}L${borde(desde)}A${radio} ${radio} 0 ${largo} 1 ${borde(hasta)}Z`, color, opciones);
}

/** Muelle en zigzag, de (x1, y1) a (x2, y2). */
export function muelle(x1, y1, x2, y2, color = GRIS, vueltas = 12, ancho = 16) {
  const largo = Math.hypot(x2 - x1, y2 - y1) || 1;
  const u = (x2 - x1) / largo;
  const v = (y2 - y1) / largo;
  const picos = Array.from({ length: vueltas }, (_, i) => {
    const avance = ((i + 1) / (vueltas + 1)) * largo;
    const lado = i % 2 ? ancho : -ancho;
    return [x1 + u * avance - v * lado, y1 + v * avance + u * lado];
  });
  return linea([[x1, y1], ...picos, [x2, y2]], color, 4);
}

/** Repite un dibujo: serie(5, i => circ(100 + i * 50, 240, 20, AZUL)). */
export const serie = (cuantos, dibuja) =>
  Array.from({ length: Math.max(0, Math.round(cuantos)) }, (_, i) => dibuja(i)).join('');

/** Gira un dibujo los grados que se digan alrededor de (x, y). */
export const gira = (grados, x, y, dibujo) =>
  `<g transform="rotate(${redondea(grados)} ${redondea(x)} ${redondea(y)})">${dibujo}</g>`;

export { grafica } from './grafica.js';
