export const MISIONES = [
  {
    texto: 'Colorea la mitad. ¿Qué porcentaje es?',
    pista: 'Hay 100 cuadros. ¿Cuántos son la mitad?',
    logro: 'La mitad es 1/2, 0,5 y el 50 %.',
    prueba: s => s.n === 50,
  },
  {
    texto: 'Colorea el 25 %.',
    pista: 'Por ciento quiere decir «de cada cien».',
    logro: 'El 25 % es la cuarta parte.',
    prueba: s => s.n === 25,
  },
  {
    texto: 'Colorea tres quintos.',
    pista: 'Un quinto de 100 son 20 cuadros.',
    logro: 'Tres quintos son 60 de cada 100: el 60 %.',
    prueba: s => s.n === 60,
  },
  {
    texto: 'Colorea 0,07.',
    pista: 'Son 7 centésimas.',
    logro: '0,07 es el 7 %. No lo confundas con 0,7, que es el 70 %.',
    prueba: s => s.n === 7,
  },
  {
    texto: 'Calcula el 20 % de 50 €.',
    pista: 'Colorea el 20 % y pon 50 en la cantidad.',
    logro: 'Son 10 €: 50 entre 100 y por 20.',
    prueba: s => s.n === 20 && s.total === 50,
  },
  {
    texto: 'Hay un 30 % de descuento en unas zapatillas de 60 €. Haz que se vea cuánto te rebajan.',
    pista: 'Descuento del 30 %, cantidad de 60.',
    logro: 'Te rebajan 18 €, así que pagas 42 €.',
    prueba: s => s.n === 30 && s.total === 60,
  },
];
