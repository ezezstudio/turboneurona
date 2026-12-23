export const MISIONES = [
  {
    texto: 'Mueve la caja sobre el hielo.',
    pista: 'Elige hielo y sube el empuje poco a poco.',
    logro: 'El hielo casi no roza: con muy poco basta.',
    prueba: s => s.suelo === 'hielo' && s.mueve,
    alInstante: true,
  },
  {
    texto: 'Sobre madera, mueve la caja de 10 kg empujando lo mínimo.',
    pista: 'Sube el empuje de uno en uno. Arranca al superar el rozamiento.',
    logro: 'La caja se mueve cuando tu empuje supera el rozamiento.',
    prueba: s => s.suelo === 'madera' && s.masa === 10 && s.mueve && s.empuje > s.max && s.empuje <= s.max + 3,
    alInstante: true,
  },
  {
    texto: 'Ponla en marcha y deja de empujar. ¿Qué pasa sobre el hielo?',
    pista: 'En el hielo, empuja hasta que coja velocidad y pulsa «Soltar».',
    logro: 'Sigue moviéndose sin que nadie la empuje. Solo la frena el rozamiento.',
    prueba: s => s.suelo === 'hielo' && s.solo > 3,
    alInstante: true,
  },
  {
    texto: 'Haz que avance siempre a la misma velocidad.',
    pista: 'Cuando ya se mueva, pon el empuje igual que el rozamiento.',
    logro: 'Si las fuerzas se compensan, la velocidad no cambia.',
    prueba: s => s.igual > 2,
    alInstante: true,
  },
  {
    texto: 'Mueve una caja de 20 kg sobre la arena.',
    pista: 'Más peso y un suelo que agarra más: necesitarás mucha fuerza.',
    logro: 'El rozamiento depende del suelo y del peso.',
    prueba: s => s.suelo === 'arena' && s.masa === 20 && s.mueve,
    alInstante: true,
  },
];
