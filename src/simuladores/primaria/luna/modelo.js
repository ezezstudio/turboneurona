import { limita } from '../../../motor/usos.js';

export const MES = 29.53; /* días de una luna nueva a la siguiente */

const FASES = [
  [12, 'Luna nueva', 'La cara iluminada mira al Sol, no a nosotros. Por eso no la vemos.'],
  [82, 'Luna creciente', 'Cada noche vemos un trozo iluminado más grande.'],
  [98, 'Cuarto creciente', 'Vemos iluminada la mitad de la cara de la Luna. Ha dado un cuarto de vuelta.'],
  [168, 'Luna creciente gibosa', 'Ya vemos más de la mitad. Falta poco para la luna llena.'],
  [192, 'Luna llena', 'La Tierra está entre el Sol y la Luna, y vemos entera la cara iluminada.'],
  [262, 'Luna menguante gibosa', 'La parte iluminada que vemos empieza a hacerse más pequeña.'],
  [278, 'Cuarto menguante', 'Volvemos a ver iluminada solo la mitad, pero la otra mitad.'],
  [348, 'Luna menguante', 'Queda un trozo fino. Pronto será luna nueva otra vez.'],
  [361, 'Luna nueva', 'La cara iluminada mira al Sol, no a nosotros. Por eso no la vemos.'],
];

/* angulo: 0 = luna nueva, 180 = luna llena.
   altura: cuánto pasa la Luna por encima o por debajo de la línea Sol-Tierra.
   En los eclipses las distancias están exageradas: el radio de la Luna vale 1. */
export function calcula({ angulo, altura }) {
  const [, nombre, porque] = FASES.find(f => angulo < f[0]);
  const deNueva = angulo > 180 ? angulo - 360 : angulo,
    deLlena = angulo - 180;
  let eclipse = null;
  const dSol = Math.hypot(deNueva / 4, altura),
    dSombra = Math.hypot(deLlena / 4, altura);
  if (dSol < 0.15) eclipse = { tipo: 'sol', total: true };
  else if (dSol < 2) eclipse = { tipo: 'sol', total: false };
  else if (dSombra < 1.6) eclipse = { tipo: 'luna', total: true };
  else if (dSombra < 3.6) eclipse = { tipo: 'luna', total: false };
  const visible = Math.round((1 - Math.cos((angulo * Math.PI) / 180)) * 50);
  return { nombre, porque, eclipse, deNueva, deLlena, visible: limita(visible, 0, 100) };
}
