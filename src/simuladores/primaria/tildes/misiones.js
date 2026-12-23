export const MISIONES = [
  {
    texto: 'Resuelve tres palabras.',
    pista: 'Dila en voz alta, como si llamaras a alguien. La sílaba que alargas es la tónica.',
    logro: 'Tónica, tipo y tilde: siempre en ese orden.',
    prueba: s => s.hechas.length >= 3,
  },
  {
    texto: 'Encuentra una esdrújula.',
    pista: 'La sílaba fuerte es la antepenúltima. Prueba con «musica» o «telefono».',
    logro: 'Las esdrújulas llevan tilde siempre.',
    prueba: s => s.hechas.some(w => w.tipo === 'esdrujula'),
  },
  {
    texto: 'Encuentra una llana que lleve tilde.',
    pista: 'Tiene que acabar en una consonante que no sea n ni s.',
    logro: 'Como árbol, lápiz o túnel.',
    prueba: s => s.hechas.some(w => w.tipo === 'llana' && w.tilde),
  },
  {
    texto: 'Encuentra una aguda que no lleve tilde.',
    pista: 'Tiene que acabar en una consonante que no sea n ni s.',
    logro: 'Como reloj, papel o pared.',
    prueba: s => s.hechas.some(w => w.tipo === 'aguda' && !w.tilde),
  },
  {
    texto: 'Resuelve cinco palabras seguidas sin ningún fallo.',
    pista: 'Sin prisa. Si dudas, mira la regla en «Las reglas».',
    logro: 'Ya dominas las reglas de acentuación.',
    prueba: s => s.racha >= 5,
  },
];
