/* Temperatura media a la larga: 13,9 °C con 280 ppm y 3 °C más por cada vez que se dobla el CO2.
   Sin gases de efecto invernadero serían unos −18 °C. */
export const temperatura = ppm => (ppm <= 0 ? -18 : 13.9 + 3 * Math.log2(ppm / 280));
export const HITOS = [
  { ppm: 0, nombre: 'Sin gases' },
  { ppm: 280, nombre: 'Año 1800' },
  { ppm: 425, nombre: 'Hoy' },
  { ppm: 560, nombre: 'El doble que en 1800' },
];
