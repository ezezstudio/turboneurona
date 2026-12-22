/* Simuladores por materias, en el orden de la portada. Cada carpeta se describe
   en su index.js: { titulo, texto, curso, pagina, dibujo(ctx, ancho, alto) }.
   El nombre de la carpeta es también su dirección. */
const FICHAS = import.meta.glob('./*/index.js', { eager: true, import: 'default' });

export const MATERIAS = [
  ['La Tierra y el universo', [
    'sistema-solar', 'estaciones', 'luna', 'gravedad', 'husos', 'tesoro', 'capas', 'placas', 'rocas',
    'agua', 'estacion', 'climas', 'climograma', 'zonas', 'rio', 'relieve']],
  ['Seres vivos y cuerpo humano', ['ecosistema', 'corazon']],
  ['Materia y energía', ['circuitos']],
  ['Matemáticas', [
    'fracciones', 'recta', 'porcentajes', 'negativos', 'multiplicar', 'division', 'primos', 'balanza',
    'area', 'angulos', 'pi', 'cuerpos', 'volumen', 'simetria', 'coordenadas', 'escalas',
    'unidades', 'tienda', 'reloj', 'media', 'probabilidad']],
  ['Lengua', ['oraciones']],
  ['Ciencias sociales', ['tiempo']],
].map(([nombre, ids]) => ({ nombre, simuladores: ids.map(id => ({ id, ...FICHAS[`./${id}/index.js`] })) }));
export const SIMULADORES = MATERIAS.flatMap(m => m.simuladores);
