export const TIPOS = [
  { id: 'noticia', nombre: 'Noticia' },
  { id: 'cuento', nombre: 'Cuento' },
  { id: 'receta', nombre: 'Receta' },
  { id: 'anuncio', nombre: 'Anuncio' },
  { id: 'carta', nombre: 'Carta' },
  { id: 'diccionario', nombre: 'Diccionario' },
];
/* Los trozos con pista van entre corchetes: [texto|por qué es una pista] */
const lee = t =>
  t.split(/(\[[^\]]+\])/).flatMap(q => {
    if (!q.trim()) return [];
    if (q[0] === '[') {
      const [a, b] = q.slice(1, -1).split('|');
      return [{ t: a, pista: b }];
    }
    return q
      .trim()
      .split(/(?<=[.,:;!?]) /)
      .map(a => ({ t: a }));
  });
export const TEXTOS = [
  {
    tipo: 'noticia',
    para: 'Informa de algo que ha pasado.',
    t: '[Un vecino encuentra una moneda romana en su huerto|Es un titular: resume lo más importante.] [Toledo, 14 de mayo.|Dice el lugar y la fecha.] El hallazgo ocurrió ayer por la tarde, cuando plantaba tomates. [Según explicó la directora del museo,|Cita a quien da la información.] la moneda tiene casi dos mil años y se expondrá en junio.',
  },
  {
    tipo: 'cuento',
    para: 'Entretiene con una historia inventada.',
    t: '[Érase una vez|Es la fórmula clásica para empezar.] una tortuga que quería volar. Cada mañana subía a la colina más alta. [Un día, un viejo búho le habló:|Un animal que habla: no es real.] —Tú no necesitas alas. Necesitas un amigo. Desde entonces viajan juntos, [y colorín, colorado, este cuento se ha acabado.|Es una fórmula para terminar.]',
  },
  {
    tipo: 'receta',
    para: 'Explica cómo preparar un plato.',
    t: 'Bizcocho de yogur. [Ingredientes: 1 yogur, 3 huevos y 200 g de harina.|Es una lista con cantidades.] [Primero, bate los huevos con el azúcar.|Da una orden y dice el orden de los pasos.] Después, añade el yogur y la harina. [Hornea 35 minutos a 180 °C.|Da el tiempo y la temperatura.] Deja que se enfríe y sírvelo.',
  },
  {
    tipo: 'anuncio',
    para: 'Convence para que compres algo.',
    t: '[¡Vuela sobre el asfalto!|Es un eslogan: corto y con exclamación.] Llegan las zapatillas Rayo. Ligeras, cómodas y en seis colores. [Las mejores del mercado.|Exagera lo bueno y no lo demuestra.] [Solo esta semana, dos pares por 49 €.|Una oferta con prisa, para que compres ya.] Búscalas en tu tienda.',
  },
  {
    tipo: 'carta',
    para: 'Comunica algo a una persona concreta.',
    t: 'Santander, 3 de julio. [Querida abuela:|Es el saludo a quien la recibe.] ¿Cómo estás? Aquí llueve todos los días, pero lo pasamos muy bien. [Te echo mucho de menos|Habla de tú a tú y cuenta sentimientos.] y tengo ganas de verte en agosto. [Un beso muy fuerte, Marta|Es la despedida y la firma.]',
  },
  {
    tipo: 'diccionario',
    para: 'Explica qué significa una palabra.',
    t: '[brújula. f.|Es la entrada, y «f.» quiere decir femenino.] [1.|Numera los distintos significados.] Instrumento con una aguja imantada que señala el norte. [Ej.:|Es una abreviatura de «ejemplo».] «Sin la brújula nos habríamos perdido en el bosque».',
  },
].map((q, id) => ({ ...q, id, trozos: lee(q.t) }));
