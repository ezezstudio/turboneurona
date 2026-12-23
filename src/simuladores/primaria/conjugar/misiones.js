export const MISIONES = [
  {
    texto: 'Pon la frase en futuro.',
    pista: 'Busca el tiempo de lo que aún no ha pasado.',
    logro: 'En futuro, la terminación se añade al infinitivo entero: cantar + é.',
    prueba: s => s.tiempo === 'futuro',
  },
  {
    texto: 'Cuenta algo que nosotros hicimos ayer.',
    pista: 'Persona «Nosotros» y pretérito perfecto simple.',
    logro: 'La acción ya terminó: pretérito perfecto simple.',
    prueba: s => s.tiempo === 'simple' && s.persona === 3,
  },
  {
    texto: 'Expresa un deseo con «Ojalá».',
    pista: 'Los deseos van en subjuntivo.',
    logro: 'El modo subjuntivo sirve para deseos y dudas.',
    prueba: s => s.tiempo === 'subj',
  },
  {
    texto: 'Consigue la forma «hicieron».',
    pista: 'Es del verbo hacer, y son ellas quienes lo hicieron.',
    logro: 'Es un verbo irregular: su raíz cambia de hac- a hic-.',
    prueba: s => s.forma === 'hicieron',
  },
  {
    texto: 'Consigue la forma «tendríais».',
    pista: 'Verbo tener. Termina igual que «cantaríais».',
    logro: 'Es la 2.ª persona del plural del condicional.',
    prueba: s => s.forma === 'tendríais',
  },
];
