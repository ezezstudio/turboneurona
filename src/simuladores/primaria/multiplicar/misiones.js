export const MISIONES = [
  {
    texto: 'Calcula 23 × 14.',
    pista: 'Pon 23 de ancho y 14 de alto. Suma los cuatro trozos.',
    logro: '200 + 30 + 80 + 12 = 322.',
    prueba: s => s.a === 23 && s.b === 14,
  },
  {
    texto: 'Haz una multiplicación que dé exactamente 400.',
    pista: 'Prueba con decenas enteras.',
    logro: 'Cuando los dos números acaban en cero, solo hay un trozo.',
    prueba: s => s.a * s.b === 400,
  },
  {
    texto: 'Mueve la línea vertical para partir 18 de una forma distinta de 10 y 8.',
    pista: 'Pon 18 de ancho y arrastra el corte, por ejemplo a 9 y 9.',
    logro: 'Puedes partir como quieras: el total no cambia.',
    prueba: s => s.a === 18 && s.ca !== 10 && s.ca > 0 && s.ca < 18,
  },
  {
    texto: 'Calcula 19 × 12 partiendo el 19 de una manera cómoda.',
    pista: 'Puedes usar 10 y 9.',
    logro: '19 × 12 = 228. También es 20 × 12 menos 12.',
    prueba: s => s.a === 19 && s.b === 12,
  },
  {
    texto: 'Consigue un cuadrado con más de 1.000 cuadritos.',
    pista: 'En un cuadrado, el ancho y el alto son iguales. Prueba más allá de 30.',
    logro: 'Has encontrado un número cuadrado.',
    prueba: s => s.a === s.b && s.a * s.b > 1000,
  },
];
