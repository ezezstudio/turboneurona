export const MISIONES = [
  {
    texto: 'Haz un ángulo recto.',
    pista: 'Como la esquina de un libro: 90°.',
    logro: 'Un ángulo recto mide 90°.',
    prueba: s => s.a === 90,
  },
  {
    texto: 'Haz un ángulo agudo de 45°.',
    pista: 'Es la mitad de un ángulo recto.',
    logro: 'Los agudos miden menos de 90°.',
    prueba: s => s.a === 45,
  },
  {
    texto: 'Esconde la medida, haz un ángulo de unos 120° a ojo y enséñala. Vale fallar por 8°.',
    pista: 'Pulsa «Esconder la medida». 120° es un ángulo recto y un tercio de otro.',
    logro: '¡Buen ojo! Los ángulos obtusos miden entre 90° y 180°.',
    prueba: s => s.aOjo && s.visible && Math.abs(s.a - 120) <= 8,
  },
  {
    texto: 'Haz un ángulo llano.',
    pista: 'Los dos lados forman una línea recta.',
    logro: 'Mide 180°: son dos ángulos rectos juntos.',
    prueba: s => s.a === 180,
  },
  {
    texto: 'Haz un ángulo de 270°.',
    pista: 'Son tres ángulos rectos.',
    logro: 'Es mayor que uno llano: se llama ángulo cóncavo.',
    prueba: s => s.a === 270,
  },
];
