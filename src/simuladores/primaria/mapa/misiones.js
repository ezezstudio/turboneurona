const racha = (m, n) => s => s.mejor[m] >= n;
export const MISIONES = [
  {
    texto: 'Explora: toca cinco comunidades para ver cómo se llaman.',
    pista: 'Toca cualquier parte del mapa.',
    logro: 'España tiene 17 comunidades autónomas y dos ciudades autónomas.',
    prueba: s => s.vistas >= 5,
  },
  {
    texto: 'Encuentra 6 comunidades seguidas sin fallar.',
    pista: 'Pulsa «Jugar» y busca la que te piden.',
    logro: '¡Buen sentido de la orientación!',
    prueba: racha('comunidades', 6),
  },
  {
    texto: 'Encuentra 5 ríos o montañas seguidos.',
    pista: 'Los ríos son azules y las montañas, marrones. Explora antes si no te los sabes.',
    logro: 'La mayoría de los ríos grandes van al Atlántico porque la Meseta está inclinada hacia el oeste.',
    prueba: racha('relieve', 5),
  },
  {
    texto: 'Encuentra 8 países de Europa seguidos.',
    pista: 'Empieza explorando. Los más pequeños llevan un círculo.',
    logro: 'Ya te orientas por Europa.',
    prueba: racha('europa', 8),
  },
  {
    texto: 'Para expertos: 10 provincias seguidas.',
    pista: 'Muchas comunidades tienen provincias con nombre de ciudad.',
    logro: '¡Impresionante!',
    prueba: racha('provincias', 10),
  },
];
