const hecho = (s, id) => s.cuerpo.id === id && s.t > 0.99;
export const MISIONES = [
  {
    texto: 'Pliega el cubo hasta cerrarlo del todo.',
    pista: 'Mueve «Plegar» hasta el final.',
    logro: 'Seis cuadrados iguales forman un cubo.',
    prueba: s => hecho(s, 'cubo'),
  },
  {
    texto: 'Busca y pliega el cuerpo que tiene 6 vértices.',
    pista: 'Los vértices son las esquinas. Tiene dos bases de tres lados.',
    logro: 'El prisma triangular tiene 3 vértices en cada base.',
    prueba: s => hecho(s, 'prisma3'),
  },
  {
    texto: 'Pliega un cuerpo con una sola base cuadrada.',
    pista: 'Los faraones los usaban como tumbas.',
    logro: 'La pirámide cuadrangular tiene 5 caras: la base y 4 triángulos.',
    prueba: s => hecho(s, 'piramide4'),
  },
  {
    texto: 'Un rectángulo se enrolla y se tapa con dos círculos. ¿Qué cuerpo es?',
    pista: 'Piensa en una lata.',
    logro: 'El cilindro: su superficie curva es un rectángulo enrollado.',
    prueba: s => hecho(s, 'cilindro'),
  },
  {
    texto: 'Pliega el cuerpo con menos caras planas de todos los que tienen solo caras planas.',
    pista: 'Tiene 4 caras, todas triángulos.',
    logro: 'No hay ningún cuerpo de caras planas con menos de 4.',
    prueba: s => hecho(s, 'piramide3'),
  },
];
