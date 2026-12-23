export const MISIONES = [
  {
    texto: 'Coloca el foro en su sitio.',
    pista: 'Busca el cruce de las dos calles más anchas.',
    logro: 'Las calles principales eran el cardo, de norte a sur, y el decumano, de este a oeste.',
    prueba: s => s.foro === 1,
  },
  {
    texto: 'Construye unas termas que funcionen.',
    pista: 'Sin acueducto no hay agua para las piscinas.',
    logro: 'El agua bajaba sola, con una pendiente muy pequeña, desde muchos kilómetros.',
    prueba: s => s.termas > 0 && s.traida,
  },
  {
    texto: 'Da casa a 1.000 personas sin que les falte agua ni comida.',
    pista: 'En una ínsula vive mucha más gente que en una domus. Cada mercado da de comer a 600.',
    logro: 'Una ciudad necesita que alguien le traiga agua y alimentos del campo.',
    prueba: s => s.gente >= 1000 && s.agua >= s.gente && s.comida >= s.gente,
  },
  {
    texto: 'Pon los tres sitios para divertirse.',
    pista: 'Termas, teatro y anfiteatro. El anfiteatro va junto a la muralla.',
    logro: 'En Mérida se conservan el teatro y el anfiteatro, uno al lado del otro.',
    prueba: s => s.ocio === 3,
  },
  {
    texto: 'Haz una ciudad completa: los ocho tipos de edificio y 1.200 personas atendidas.',
    pista: 'El templo va pegado al foro.',
    logro: '¡Ave! Tu ciudad está lista.',
    prueba: s => s.tipos === 8 && s.gente >= 1200 && s.agua >= s.gente && s.comida >= s.gente,
  },
];
