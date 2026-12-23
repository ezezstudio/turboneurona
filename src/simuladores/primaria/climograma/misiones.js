export const MISIONES = [
  {
    texto: 'Coloca bien la lluvia de enero, febrero y marzo.',
    pista: 'Mira la tabla y arrastra cada barra hasta su número. Se lee en la escala azul.',
    logro: 'Las barras se leen en la escala de la izquierda.',
    prueba: s => s.lluvia[0] && s.lluvia[1] && s.lluvia[2],
  },
  {
    texto: 'Ahora coloca los puntos de temperatura de tres meses.',
    pista: 'Cambia a «Temperatura» y usa la escala roja, la de la derecha.',
    logro: 'Cuidado: en la escala roja cada número vale la mitad que en la azul.',
    prueba: s => s.temp.filter(Boolean).length >= 3 && !s.ayuda,
  },
  {
    texto: 'Completa un climograma entero.',
    pista: 'Si te cansas, pulsa «Completar el resto».',
    logro: 'Un vistazo basta para saber cuándo llueve y cuándo hace calor.',
    prueba: s => s.completo,
  },
  {
    texto: 'Adivina de qué clima es.',
    pista: 'Mira el verano: ¿llueve? Mira el invierno: ¿hace mucho frío?',
    logro: 'Has leído un climograma como un geógrafo.',
    prueba: s => s.aciertos >= 1,
  },
  {
    texto: 'Acierta tres climas distintos.',
    pista: 'Pulsa «Otro lugar».',
    logro: 'Ya reconoces los climas de España por su dibujo.',
    prueba: s => s.aciertos >= 3,
  },
];
