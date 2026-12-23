export const MISIONES = [
  {
    texto: 'Saca un objeto entero.',
    pista: 'Donde hay un objeto, la tierra tiene puntitos claros. Usa ahí el paletín y luego la brocha.',
    logro: 'Cuanto más despacio se excava, menos se rompe.',
    prueba: s => s.enteros.length >= 1,
  },
  {
    texto: 'Llega a la capa romana.',
    pista: 'Para bajar hay que quitar primero lo que hay encima. En la tierra sin puntitos puedes usar la pala.',
    logro: 'Lo que está más abajo quedó enterrado antes: es más antiguo.',
    prueba: s => s.fondo >= 3,
  },
  {
    texto: 'Encuentra enteros los dos objetos de la Prehistoria.',
    pista: 'Están en la capa más profunda.',
    logro: 'De la Prehistoria no hay textos: casi todo se sabe por los objetos.',
    prueba: s => s.enteros.includes('flecha') && s.enteros.includes('cuenco'),
  },
  {
    texto: 'Contesta bien cuatro preguntas sobre los objetos.',
    pista: 'Las preguntas salen en «La excavación» cuando encuentras dos objetos.',
    logro: 'Eso es usar la capa para poner fecha.',
    prueba: s => s.aciertos >= 4,
  },
  {
    texto: 'Saca los ocho objetos sin romper ninguno.',
    pista: 'Si has roto alguno, empieza en «Otro yacimiento».',
    logro: '¡Ya tienes una sala de museo!',
    prueba: s => s.enteros.length === 8,
  },
];
