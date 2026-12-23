export const MISIONES = [
  {
    texto: 'Consigue que la planta suelte oxígeno.',
    pista: 'Necesita tres cosas a la vez: luz, agua y dióxido de carbono.',
    logro: 'La hoja fabrica su alimento y el oxígeno le sobra.',
    prueba: s => s.ritmo > 20,
    alInstante: true,
  },
  {
    texto: 'Consigue el ritmo más alto posible.',
    pista: 'Sube las tres cosas. El agua también: si no, frena a las demás.',
    logro: 'A tope. Las tres hacen falta por igual.',
    prueba: s => s.ritmo >= 95,
    alInstante: true,
  },
  {
    texto: 'Pon mucha luz y mucha agua, pero sin dióxido de carbono.',
    pista: 'Baja solo el dióxido de carbono hasta cero.',
    logro: 'Sin dióxido de carbono no puede fabricar azúcar, por mucha luz que tenga.',
    prueba: s => s.luz >= 80 && s.agua >= 80 && s.co2 === 0,
  },
  {
    texto: 'Haz que sea de noche. ¿Qué gas toma ahora la planta?',
    pista: 'Baja la luz a cero.',
    logro: 'Las plantas respiran día y noche: toman oxígeno, igual que tú. La fotosíntesis solo la hacen con luz.',
    prueba: s => s.luz === 0,
  },
  {
    texto: 'Junta 300 burbujas de oxígeno.',
    pista: 'Pon todo alto y espera un poco.',
    logro: 'El oxígeno que respiramos viene de las plantas y de las algas.',
    prueba: s => s.total >= 300,
    alInstante: true,
  },
];
