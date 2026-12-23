const bien = s => s.estado === 'bien';
export const MISIONES = [
  {
    texto: 'Forma una oración en la que concuerde todo.',
    pista: 'Por ejemplo: un determinante, un nombre y un verbo.',
    logro: 'El sujeto dice de quién hablamos, y el predicado, qué hace.',
    prueba: s => bien(s) && s.nombre && s.verbo,
  },
  {
    texto: 'Haz una oración con el sujeto en plural.',
    pista: 'Si hay más de uno, cambian el determinante, el nombre y el verbo.',
    logro: 'Al pasar a plural, todo el grupo cambia a la vez.',
    prueba: s => bien(s) && s.nombre?.n === 'p',
  },
  {
    texto: 'Añade un adjetivo femenino y plural.',
    pista: 'Busca un nombre que sea femenino y plural: hay uno.',
    logro: 'El adjetivo tiene el mismo género y número que el nombre.',
    prueba: s => bien(s) && s.adj?.g === 'f' && s.adj.n === 'p',
  },
  {
    texto: 'Usa «nosotros» como sujeto.',
    pista: 'Está en los pronombres. El verbo tiene que acabar en «-mos».',
    logro: '«Nosotros» es la primera persona del plural.',
    prueba: s => bien(s) && s.pron?.t === 'nosotros',
  },
  {
    texto: 'Haz una oración correcta sin escribir el sujeto.',
    pista: 'Quita el sujeto y elige un verbo que diga por sí solo quién lo hace, como «canto».',
    logro: 'Es un sujeto omitido: no aparece, pero se sabe quién es.',
    prueba: s => bien(s) && s.tacito,
  },
  {
    texto: 'Inventa una oración que concuerde, pero que sea un disparate.',
    pista: '¿Qué podrían hacer una mesa o unos zapatos?',
    logro: 'Una oración puede estar bien construida y no tener sentido en la realidad.',
    prueba: s => bien(s) && s.rara,
  },
];
