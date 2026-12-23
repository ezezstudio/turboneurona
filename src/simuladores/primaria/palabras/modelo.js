export const PREFIJOS = [
  ['', 'sin prefijo'],
  ['in', 'lo contrario'],
  ['des', 'lo contrario'],
  ['re', 'otra vez'],
  ['sub', 'debajo'],
  ['pre', 'antes'],
].map(([id, idea]) => ({ id: id || 'nada', nombre: id ? id + '-' : 'Nada', idea }));
export const SUFIJOS = [
  ['', 'sin sufijo'],
  ['ero', 'oficio o recipiente'],
  ['ista', 'oficio'],
  ['ería', 'tienda o taller'],
  ['ito', 'pequeño'],
  ['azo', 'golpe o tamaño grande'],
  ['dad', 'cualidad'],
  ['mente', 'de qué manera'],
].map(([id, idea]) => ({ id: id || 'nada', nombre: id ? '-' + id : 'Nada', idea }));
export const RAICES = [
  'zapato',
  'libro',
  'flor',
  'feliz',
  'leal',
  'útil',
  'igual',
  'marino',
  'historia',
  'hacer',
  'leer',
  'balón',
].map(id => ({ id, nombre: id }));
/* prefijo|raíz|sufijo: palabra, significado, clase */
const L = `|zapato|: zapato, Calzado que cubre el pie, nombre
|zapato|ero: zapatero, Persona que hace o arregla zapatos, nombre
|zapato|ería: zapatería, Tienda o taller de zapatos, nombre
|zapato|ito: zapatito, Zapato pequeño, nombre
|zapato|azo: zapatazo, Golpe dado con un zapato, nombre
|libro|: libro, Conjunto de hojas escritas y encuadernadas, nombre
|libro|ero: librero, Persona que vende libros, nombre
|libro|ería: librería, Tienda de libros, nombre
|libro|ito: librito, Libro pequeño, nombre
|flor|: flor, Parte de la planta donde se forma el fruto, nombre
|flor|ero: florero, Recipiente para poner flores, nombre
|flor|ista: florista, Persona que vende flores, nombre
|feliz|: feliz, Que está muy contento, adjetivo
in|feliz|: infeliz, Que no es feliz, adjetivo
|feliz|dad: felicidad, Estado de quien es feliz, nombre
in|feliz|dad: infelicidad, Falta de felicidad, nombre
|feliz|mente: felizmente, De manera feliz, adverbio
in|feliz|mente: infelizmente, De manera infeliz, adverbio
|leal|: leal, Que no engaña a sus amigos, adjetivo
des|leal|: desleal, Que no es leal, adjetivo
|leal|dad: lealtad, Cualidad de quien es leal, nombre
des|leal|dad: deslealtad, Falta de lealtad, nombre
|leal|mente: lealmente, De manera leal, adverbio
des|leal|mente: deslealmente, De manera desleal, adverbio
|útil|: útil, Que sirve para algo, adjetivo
in|útil|: inútil, Que no sirve, adjetivo
|útil|dad: utilidad, Cualidad de lo que sirve, nombre
in|útil|dad: inutilidad, Cualidad de lo que no sirve, nombre
|útil|mente: útilmente, De manera útil, adverbio
in|útil|mente: inútilmente, Sin conseguir nada, adverbio
|igual|: igual, Que no se diferencia de otro, adjetivo
des|igual|: desigual, Que no es igual, adjetivo
|igual|dad: igualdad, Cualidad de lo que es igual, nombre
des|igual|dad: desigualdad, Falta de igualdad, nombre
|igual|mente: igualmente, De la misma manera, adverbio
|marino|: marino, Del mar, adjetivo
|marino|ero: marinero, Persona que trabaja en un barco, nombre
sub|marino|: submarino, Barco que navega bajo el agua, nombre
sub|marino|ista: submarinista, Persona que bucea, nombre
|historia|: historia, Lo que ha ocurrido en el pasado, nombre
pre|historia|: prehistoria, Época anterior a la escritura, nombre
|hacer|: hacer, Fabricar o realizar algo, verbo
des|hacer|: deshacer, Quitar lo que estaba hecho, verbo
re|hacer|: rehacer, Volver a hacer, verbo
|leer|: leer, Entender lo que está escrito, verbo
re|leer|: releer, Volver a leer, verbo
|balón|: balón, Pelota grande, nombre
|balón|azo: balonazo, Golpe dado con un balón, nombre`;
export const PALABRAS = Object.fromEntries(
  L.split('\n').map(l => {
    const [k, r] = l.split(': '),
      [palabra, ...m] = r.split(', ');
    return [k, { palabra, clase: m.pop(), dice: m.join(', ') }];
  }),
);
