export const MISIONES = [
  {
    texto: 'Haz que la media sea exactamente 5 libros.',
    pista: 'Suma todos los libros y divide entre 6. Para que dé 5 tienen que ser 30 en total.',
    logro: 'La media es el total repartido por igual.',
    prueba: s => s.media === 5,
  },
  {
    texto: 'Con media 5, haz que nadie haya leído justo 5 libros.',
    pista: 'Por cada libro que le quites a uno, dale uno a otro.',
    logro: 'La media puede ser un número que no tiene nadie.',
    prueba: s => s.media === 5 && !s.v.includes(5),
  },
  {
    texto: 'Haz que uno haya leído 12 libros y los demás, 2 o menos. ¿La media cuenta bien lo que pasa?',
    pista: 'Sube a una persona hasta arriba y baja a las demás.',
    logro: 'Un dato muy distinto tira mucho de la media. Aquí la mediana describe mejor al grupo.',
    prueba: s => s.v.filter(x => x === 12).length === 1 && s.v.filter(x => x <= 2).length === 5,
  },
  {
    texto: 'Pulsa «Repartir por igual» y mira qué altura alcanzan todas las barras.',
    pista: 'El botón está bajo el gráfico.',
    logro: 'Todas quedan a la altura de la media: por eso se dice que es un reparto justo.',
    prueba: s => s.igual,
  },
  {
    texto: 'Cambia al gráfico de sectores. ¿Quién tiene el trozo más grande?',
    pista: 'Usa los botones de arriba.',
    logro: 'Los sectores enseñan qué parte del total es cada uno. Las barras son mejores para comparar.',
    prueba: s => s.tipo === 'sectores',
  },
];
