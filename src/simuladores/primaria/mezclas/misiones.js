export const MISIONES = [
  {
    texto: 'Separa la arena del agua.',
    pista: 'La arena no se disuelve. ¿Qué la dejaría atrás?',
    logro: 'La arena se queda en el filtro porque sus granos no caben por los agujeros.',
    prueba: s => s.hechas.includes('arena'),
  },
  {
    texto: 'Recupera la sal que está disuelta en el agua.',
    pista: 'El filtro no sirve: la sal pasa con el agua. Dale calor.',
    logro: 'El agua se evapora y la sal se queda.',
    prueba: s => s.hechas.includes('sal'),
  },
  {
    texto: 'Separa el agua y el aceite.',
    pista: 'El aceite se queda encima. Hay un método para líquidos que no se mezclan.',
    logro: 'Has decantado la mezcla.',
    prueba: s => s.hechas.includes('aceite'),
  },
  {
    texto: 'Separa las dos mezclas secas: arena con piedras y arena con hierro.',
    pista: 'En una te ayuda el tamaño de los granos; en la otra, el magnetismo.',
    logro: 'Cada método aprovecha una diferencia entre las sustancias.',
    prueba: s => s.hechas.includes('piedras') && s.hechas.includes('hierro'),
  },
  {
    texto: 'Separa arena, sal y hierro.',
    pista: 'Empieza por el imán. Después, la sal se disuelve en agua y la arena no.',
    logro: 'Has usado varios métodos en orden, como en un laboratorio.',
    prueba: s => s.hechas.includes('triple'),
  },
];
