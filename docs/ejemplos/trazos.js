/* Los dibujos de la biblioteca de componentes. Se enseña cada uno con su código, tal como está aquí:
   un comentario con lo que hace y una función que lo dibuja en un lienzo de 960 × 200. */
import {
  AGUA,
  AZUL,
  COLORES,
  GRIS,
  MORADO,
  NARANJA,
  ROJO,
  TINTA,
  VERDE,
  camino,
  circ,
  elipse,
  flecha,
  gira,
  grafica,
  linea,
  muelle,
  poli,
  rect,
  rotulo,
  sector,
  segmento,
  serie,
  texto,
} from '../../src/motor/trazos.js';

/* Formas básicas */
export const formas = () =>
  rect(120, 50, 160, 100, AZUL, { r: 6 }) + circ(480, 100, 55, NARANJA) + elipse(740, 100, 100, 45, VERDE);

/* Bordes, transparencia y líneas de puntos */
export const opciones = () =>
  rect(120, 50, 160, 100, AGUA, { trazo: AZUL, g: 5 }) +
  circ(440, 100, 55, NARANJA, { op: 0.4 }) +
  circ(500, 100, 55, NARANJA, { op: 0.4 }) +
  rect(660, 50, 160, 100, 'none', { trazo: GRIS, guion: true });

/* Líneas y figuras con varios puntos */
// prettier-ignore
export const puntos = () =>
  segmento(100, 150, 280, 50, TINTA, 4) +
  linea([[380, 150], [440, 60], [500, 130], [560, 50]], ROJO, 5) +
  poli([[660, 150], [750, 40], [840, 150]], MORADO);

/* Curvas, con las órdenes de SVG */
export const curva = () => camino('M200 150C350 -50 600 250 760 50', 'none', { trazo: AZUL, g: 6 });

/* Rótulos: el último dato dice qué parte del texto está en ese punto */
export const rotulos = () =>
  segmento(480, 20, 480, 180, GRIS, 2, { guion: true }) +
  texto('empieza aquí', 480, 60, 22, TINTA, 'start') +
  texto('centrado', 480, 110, 22, AZUL) +
  texto('acaba aquí', 480, 160, 22, TINTA, 'end');

/* Un rótulo con borde blanco, para escribir encima de otras cosas */
export const encima = () => segmento(200, 105, 760, 105, ROJO, 8) + rotulo('se lee bien', 480, 112, 26);

/* Flechas, para fuerzas y sentidos */
export const flechas = () => flecha(200, 100, 380, 100, ROJO, 6, 'peso') + flecha(700, 170, 700, 60, AZUL, 6, 'empuje');

/* Muelles y sectores */
export const piezas = () =>
  muelle(120, 100, 420, 100, GRIS) + sector(700, 100, 80, 0, 90, NARANJA) + sector(700, 100, 80, 90, 360, AZUL);

/* Repetir y girar */
export const repetir = () =>
  serie(6, i => circ(120 + i * 60, 100, 22, COLORES[i])) + gira(30, 740, 100, rect(660, 70, 160, 60, VERDE));

/* Gráficas. Con X e Y se colocan cosas encima */
export const curvas = () => {
  const g = grafica({
    x: 120,
    y: 30,
    w: 720,
    h: 120,
    ejeX: [0, 10, 2, 'tiempo (s)'],
    ejeY: [0, 50, 25, 'velocidad (m/s)'],
    curvas: [{ f: t => 5 * t }],
    puntos: [[6, 30, ROJO]],
  });
  return g + segmento(g.X(6), g.Y(30), g.X(6), g.Y(0), ROJO, 2, { guion: true });
};
