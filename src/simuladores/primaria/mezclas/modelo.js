export const COSAS = {
  arena: { nombre: 'arena', color: '#d3a95c' },
  sal: { nombre: 'sal', color: '#ffffff' },
  hierro: { nombre: 'limaduras de hierro', color: '#374151' },
  piedras: { nombre: 'piedras', color: '#8d97a5' },
  agua: { nombre: 'agua', color: '#7fbfe8' },
  aceite: { nombre: 'aceite', color: '#e8c33c' },
};
export const MEZCLAS = [
  { id: 'arena', nombre: 'Agua con arena', lleva: ['arena', 'agua'], tipo: 'Heterogénea' },
  { id: 'sal', nombre: 'Agua con sal', lleva: ['sal', 'agua'], tipo: 'Homogénea' },
  { id: 'aceite', nombre: 'Agua con aceite', lleva: ['agua', 'aceite'], tipo: 'Heterogénea' },
  { id: 'piedras', nombre: 'Arena con piedras', lleva: ['arena', 'piedras'], tipo: 'Heterogénea' },
  { id: 'hierro', nombre: 'Arena con hierro', lleva: ['arena', 'hierro'], tipo: 'Heterogénea' },
  { id: 'triple', nombre: 'Arena, sal y hierro', lleva: ['arena', 'sal', 'hierro'], tipo: 'Heterogénea' },
];
export const METODOS = [
  { id: 'filtrar', nombre: 'Filtrar' },
  { id: 'decantar', nombre: 'Decantar' },
  { id: 'evaporar', nombre: 'Evaporar' },
  { id: 'iman', nombre: 'Pasar un imán' },
  { id: 'cribar', nombre: 'Cribar' },
  { id: 'agua', nombre: 'Echar agua' },
];

/* Qué ocurre al usar un método con lo que hay en el vaso: { saca, pon, dice } o { no } */
export function aplica(metodo, hay) {
  const tiene = c => hay.includes(c),
    solidos = hay.filter(c => ['arena', 'hierro', 'piedras'].includes(c));
  if (metodo === 'agua')
    return tiene('agua')
      ? { no: 'Ya hay agua.' }
      : {
          pon: 'agua',
          dice: tiene('sal') ? 'La sal se ha disuelto. No se ve, pero sigue ahí.' : 'Ahora hay agua en la mezcla.',
        };
  if (metodo === 'iman')
    return tiene('hierro')
      ? { saca: 'hierro', dice: 'El imán se ha llevado el hierro.' }
      : { no: 'Aquí no hay nada que el imán atraiga.' };
  if (metodo === 'cribar')
    return tiene('agua')
      ? { no: 'La criba sirve para separar sólidos secos.' }
      : tiene('piedras') && solidos.length > 1
        ? { saca: 'piedras', dice: 'La arena cae por los agujeros y las piedras se quedan arriba.' }
        : { no: 'Todos los granos son pequeños y pasan por los agujeros.' };
  if (metodo === 'decantar')
    return tiene('aceite') && tiene('agua')
      ? { saca: 'agua', dice: 'El agua está debajo. Se abre la llave, cae el agua y se cierra al llegar el aceite.' }
      : { no: 'Se decantan dos líquidos que no se mezclan, y aquí no los hay.' };
  if (metodo === 'filtrar') {
    if (!tiene('agua')) return { no: 'Para filtrar hace falta un líquido.' };
    if (!solidos.length)
      return {
        no: tiene('sal')
          ? 'La sal disuelta pasa por el filtro junto con el agua.'
          : 'Los dos líquidos pasan por el filtro.',
      };
    if (solidos.length > 1)
      return { no: 'Se quedarían juntos en el filtro la arena y el hierro. Saca antes uno de ellos.' };
    return { saca: solidos[0], dice: `La ${COSAS[solidos[0]].nombre} se queda en el filtro y el agua pasa.` };
  }
  if (!tiene('agua')) return { no: 'No hay agua que evaporar.' };
  if (tiene('aceite')) return { no: 'Podrías quemar el aceite. Hay una forma más fácil: mira cómo se colocan.' };
  if (solidos.length && tiene('sal'))
    return { no: 'Volverías a tener los sólidos mezclados. Quita antes los que no se disuelven.' };
  return {
    saca: 'agua',
    dice: tiene('sal')
      ? 'El agua se va en forma de vapor y queda la sal. Así funcionan las salinas.'
      : 'El agua se va en forma de vapor y queda el sólido.',
  };
}
