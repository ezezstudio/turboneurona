const ve = (id, c) => s => s.vistas.includes(`${id}|${c}`);
export const MISIONES = [
  {
    texto: 'Salva a los niños.',
    pista: 'En «Vamos a comer niños», pon una coma antes de la persona a la que se habla.',
    logro: 'Una coma puede salvar vidas.',
    prueba: ve('comer', '3'),
  },
  {
    texto: 'Haz que el señor se quede esperando.',
    pista: 'Elige la frase 2 y prueba la coma.',
    logro: 'Dos palabras y una coma, y el mensaje es el contrario.',
    prueba: ve('esperar', '1'),
  },
  {
    texto: 'En la frase 3, consigue primero el castigo y luego el perdón.',
    pista: 'Prueba la coma en un hueco y después en el otro.',
    logro: 'La misma frase dice una cosa y la contraria.',
    prueba: s => ve('perdon', '1')(s) && ve('perdon', '2')(s),
  },
  {
    texto: 'En la frase 4, consigue que todos los alumnos llegaran tarde.',
    pista: 'Hacen falta dos comas: una abre la explicación y otra la cierra.',
    logro: 'Lo que va entre comas es una explicación sobre todos.',
    prueba: ve('alumnos', '2,5'),
  },
  {
    texto: 'Ordena la lista de la compra: pan de ajo, queso y tomate.',
    pista: 'Antes de la «y» no va coma.',
    logro: 'Tres cosas, una sola coma.',
    prueba: ve('lista', '4'),
  },
];
