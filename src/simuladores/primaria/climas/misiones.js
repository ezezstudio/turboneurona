export const MISIONES = [
  {
    texto: 'Busca la ciudad en la que más llueve en un año, sin contar la montaña.',
    pista: 'Está en la costa del norte.',
    logro: 'Santander, con más de 1.000 mm al año. Por eso el norte es tan verde.',
    prueba: s => s.id === 'santander',
  },
  {
    texto: 'Busca el lugar donde menos llueve.',
    pista: 'Está en el sureste, junto al mar.',
    logro: 'En Almería caen unos 200 mm al año. Cerca está el desierto de Tabernas.',
    prueba: s => s.id === 'almeria',
  },
  {
    texto: '¿Dónde hay más diferencia entre el mes más frío y el más caluroso? Elige ese lugar.',
    pista: 'Lejos del mar las temperaturas cambian mucho más.',
    logro: 'En Madrid hay casi 20 grados de diferencia.',
    prueba: s => s.id === 'madrid',
  },
  {
    texto: 'Encuentra el lugar en el que casi siempre es primavera.',
    pista: 'Está en unas islas del Atlántico.',
    logro: 'En Santa Cruz de Tenerife solo hay unos 8 grados entre enero y agosto.',
    prueba: s => s.id === 'tenerife',
  },
  {
    texto: 'Pon el mapa en enero y busca el lugar donde se puede esquiar.',
    pista: 'Usa el mando de los meses y mira las temperaturas.',
    logro: 'En la montaña, a casi 1.900 metros, la media de enero ronda los 0 °C.',
    prueba: s => s.id === 'navacerrada' && s.mes === 0,
  },
];
