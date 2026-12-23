export const MISIONES = [
  {
    texto: 'Consigue que no falte luz a ninguna hora, como sea.',
    pista: 'El gas funciona a cualquier hora. Súbelo hasta que desaparezca la zona a rayas.',
    logro: 'Ya hay luz todo el día. Mira ahora cuánto CO₂ sale.',
    prueba: s => s.apagon === 0,
  },
  {
    texto: 'Pon mucho sol y nada más. ¿A qué horas falta luz?',
    pista: 'Baja lo demás a cero y sube el sol por encima de 100.',
    logro: 'De noche no hay sol, y es cuando más luz se enciende.',
    prueba: s => s.sol >= 100 && !s.viento && !s.agua && !s.gas && !s.bateria,
  },
  {
    texto: 'Que no falte luz y al menos la mitad sea renovable.',
    pista: 'Combina sol, viento y agua, y deja el gas para lo que falte.',
    logro: 'Eso se llama mezcla energética: unas fuentes ayudan a otras.',
    prueba: s => s.apagon === 0 && s.renovable >= 50,
  },
  {
    texto: 'Un día de sol y viento, que no falte luz sin gastar gas.',
    pista: 'Pon baterías grandes: guardan lo que sobra al mediodía para la noche.',
    logro: 'Las baterías guardan la energía que sobra para cuando hace falta.',
    prueba: s => s.apagon === 0 && s.gas === 0,
  },
  {
    texto: 'Con esa ciudad sin gas, prueba los otros dos días. Haz que alguno también salga bien.',
    pista: 'Si no hay viento, necesitas más sol, más baterías y toda el agua.',
    logro: 'Hay que prepararse para los días malos. Por eso conviene no depender de una sola fuente.',
    prueba: s => s.apagon === 0 && s.gas === 0 && s.tiempo !== 'bueno',
  },
];
