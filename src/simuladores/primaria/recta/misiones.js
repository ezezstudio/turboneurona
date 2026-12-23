const es = (s, n) => Math.abs(s.valor - n) < 1e-9;
export const MISIONES = [
  {
    texto: 'Llega al número 2,5.',
    pista: 'Primero toca el trozo que va del 2 al 3. Después, en la segunda recta, busca el 2,5.',
    logro: 'Está justo a la mitad entre 2 y 3.',
    prueba: s => es(s, 2.5),
  },
  {
    texto: 'Llega al 3,47.',
    pista: 'Entre 3 y 4; luego entre 3,4 y 3,5; y después cuenta 7 rayas.',
    logro: 'Tres unidades, cuatro décimas y siete centésimas.',
    prueba: s => es(s, 3.47),
  },
  {
    texto: 'Encuentra un número mayor que 1,2 y menor que 1,3.',
    pista: 'Parece que no hay nada en medio, pero amplía ese trozo.',
    logro: 'Siempre se puede encontrar otro número entre dos decimales.',
    prueba: s => s.valor > 1.2 && s.valor < 1.3,
  },
  {
    texto: 'Busca un número muy pequeño: ocho milésimas.',
    pista: 'Empieza en el trozo del 0 al 1 y amplía siempre el primero.',
    logro: 'Es 0,008. Los ceros guardan el sitio de las décimas y las centésimas.',
    prueba: s => es(s, 0.008),
  },
  {
    texto: '¿Cuál es mayor, 4,9 o 4,15? Llega al mayor.',
    pista: 'Fíjate primero en las décimas: 9 décimas o 1 décima.',
    logro: '4,9 es mayor, aunque tenga menos cifras.',
    prueba: s => es(s, 4.9),
  },
];
