export default {
  nombre: 'Sujeto y predicado',
  tipo: 'analiza',
  mision: ['Marca las dos partes.', 'Busca primero el verbo.', 'El verbo es el núcleo del predicado.'],
  etiquetas: [
    ['s', 'Sujeto'],
    ['p', 'Predicado'],
  ],
  /* Cada trozo: [texto, etiqueta o null, por qué] */
  textos: [
    [
      ['Mi hermana', 's', 'Concuerda con «juega».'],
      ['juega al ajedrez', 'p', 'Lleva el verbo.'],
      ['.', null],
    ],
  ],
};
