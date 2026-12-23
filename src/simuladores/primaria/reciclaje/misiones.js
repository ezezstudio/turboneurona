export const MISIONES = [
  {
    texto: 'Coloca bien cinco residuos.',
    pista: 'Arrastra cada ficha a su contenedor.',
    logro: 'Si se separa bien, casi todo puede tener otra vida.',
    prueba: s => s.bien >= 5,
  },
  {
    texto: 'Coloca los catorce.',
    pista: 'Hay tres con trampa: el brik, la servilleta y el vaso roto.',
    logro: '¡Todo en su sitio!',
    prueba: s => s.bien >= 14,
  },
  {
    texto: 'Repítelo con dos fallos como mucho.',
    pista: 'Pulsa «Volver a empezar» si te has equivocado más veces.',
    logro: '¡Ya puedes enseñárselo a tu familia!',
    prueba: s => s.bien >= 14 && s.mal <= 2,
  },
  {
    texto: 'Ordena los residuos según lo que tardan en desaparecer.',
    pista: 'Cambia a «Cuánto tarda». Toca primero el que antes desaparece.',
    logro: 'El vidrio puede durar miles de años, pero se recicla una y otra vez.',
    prueba: s => s.orden,
  },
];
