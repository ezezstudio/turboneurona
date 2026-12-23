export const CAJAS = [
  { id: 'hecho', nombre: 'Hecho', texto: 'Se puede comprobar', color: '#0369a1' },
  { id: 'opinion', nombre: 'Opinión', texto: 'Lo que alguien piensa o siente', color: '#c2410c' },
];
const F = `El partido acabó 3 a 1.|hecho|basta con mirar el marcador.
Fue el partido más emocionante del año.|opinion|a otra persona pudo aburrirle.
El Teide es la montaña más alta de España.|hecho|se puede medir.
Subir montañas es aburrido.|opinion|depende de quién lo diga.
La película dura dos horas.|hecho|se puede cronometrar.
La película es demasiado larga.|opinion|«demasiado» es una valoración.
El Quijote lo escribió Cervantes.|hecho|hay documentos que lo prueban.
Todos deberían leer el Quijote.|opinion|dice lo que alguien cree que habría que hacer.
Ayer llovió en Vigo.|hecho|se mira en los datos del tiempo.
El otoño es la estación más bonita.|opinion|la belleza no se puede medir.`;
export const COSAS = F.split('\n').map((l, id) => {
  const [nombre, caja, porque] = l.split('|');
  return { id: `f${id}`, nombre, caja, porque, pista: 'Pregúntate: ¿cómo podría comprobarlo?' };
});
/* Con asterisco, las opiniones */
const T = [
  {
    id: 'noticia',
    nombre: 'Una noticia',
    t: [
      'El ayuntamiento abrió el lunes un nuevo parque.',
      '*Es el lugar más bonito de la ciudad.',
      'Tiene 40 árboles y una fuente.',
      'Costó 200.000 euros.',
      '*Fue un gasto exagerado.',
      'Abre de ocho de la mañana a diez de la noche.',
      '*Los vecinos no se merecen menos.',
    ],
  },
  {
    id: 'anuncio',
    nombre: 'Un anuncio',
    t: [
      '*La bici Trueno te hará feliz.',
      'Pesa 9 kilos.',
      'Tiene 21 marchas.',
      '*No hay otra igual.',
      '*Su diseño es una maravilla.',
      'Se vende en rojo y en azul.',
      'La garantía dura dos años.',
    ],
  },
];
export const TEXTOS = T.map(x => ({ ...x, trozos: x.t.map(q => ({ t: q.replace('*', ''), opina: q[0] === '*' })) }));
