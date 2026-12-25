export const MISIONES = [
  {
    texto: 'Pon tus costumbres de verdad.',
    pista: 'Cambia las que no se parezcan a lo que haces.',
    logro: 'Nadie tiene una huella cero. Lo importante es saber dónde se puede mejorar.',
    prueba: s => s.cambios >= 2,
  },
  {
    texto: '¿Qué plato principal contamina más?',
    pista: 'Prueba los tres y mira la barra.',
    logro: 'La ternera, con mucha diferencia: las vacas necesitan mucho terreno y sueltan metano.',
    prueba: s => s.r.comida === 'ternera',
  },
  {
    texto: 'Consigue un día con menos de 3 kg de CO₂.',
    pista: 'Mira cuáles son las barras más largas y empieza por ahí.',
    logro: 'Pequeños cambios todos los días suman mucho en un año.',
    prueba: s => s.co2 < 3,
  },
  {
    texto: 'Baja el agua a menos de 60 litros.',
    pista: 'Fíjate en la ducha y en los dientes.',
    logro: 'Un baño gasta lo mismo que cuatro duchas cortas.',
    prueba: s => s.agua < 60,
  },
];
