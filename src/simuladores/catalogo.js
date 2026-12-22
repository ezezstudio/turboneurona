/* Simuladores por materias, en el orden de la portada. Cada carpeta se describe
   en su index.js: { titulo, texto, curso, pagina, dibujo(ctx, ancho, alto) }.
   Las explicaciones de cada curso están en su cursos.js. El nombre de la carpeta es también su dirección. */
const FICHAS = import.meta.glob('./*/index.js', { eager: true, import: 'default' });

const CURSOS = import.meta.glob('./*/cursos.js', { eager: true, import: 'default' });

/* Filtros de la portada. Un apartado puede estar en más de una materia. */
export const AREAS = [{ id: 'naturales', nombre: 'Naturales' }, { id: 'sociales', nombre: 'Sociales' }, { id: 'matematicas', nombre: 'Matemáticas' }, { id: 'lengua', nombre: 'Lengua' }, { id: 'tecnologia', nombre: 'Tecnología y arte' }];

export const MATERIAS = [
  ['La Tierra y el universo', ['naturales', 'sociales'], [
    'sistema-solar', 'estaciones', 'luna', 'gravedad', 'husos', 'tesoro', 'capas', 'placas', 'rocas',
    'agua', 'estacion', 'climas', 'climograma', 'zonas', 'rio', 'relieve']],
  ['Seres vivos y cuerpo humano', ['naturales'], [
    'ecosistema', 'redes', 'fotosintesis', 'planta', 'polinizacion', 'clave', 'adaptaciones', 'microscopio',
    'reciclaje', 'invernadero', 'huella', 'corazon', 'digestion', 'esqueleto', 'sentidos', 'reaccion', 'plato']],
  ['Materia, energía y máquinas', ['naturales'], [
    'estados', 'mezclas', 'flota', 'fuerzas', 'palancas', 'engranajes', 'circuitos', 'conductores', 'imanes',
    'espejos', 'colores', 'sonido', 'energia']],
  ['Matemáticas', ['matematicas'], [
    'fracciones', 'recta', 'porcentajes', 'negativos', 'multiplicar', 'division', 'primos', 'balanza',
    'area', 'angulos', 'pi', 'cuerpos', 'volumen', 'simetria', 'coordenadas', 'escalas',
    'unidades', 'tienda', 'reloj', 'media', 'probabilidad']],
  ['Lengua', ['lengua'], [
    'oraciones', 'conjugar', 'palabras', 'tildes', 'sinonimos', 'coma', 'detective', 'hecho', 'poesia', 'historias']],
  ['Historia, geografía y sociedad', ['sociales'], ['tiempo', 'mapa', 'excavacion', 'romana', 'medieval', 'mesa', 'piramide', 'elecciones', 'presupuesto']],
  ['Tecnología, música y arte', ['tecnologia'], ['robot', 'secretos', 'binarios', 'ritmos', 'perspectiva']],
].map(([nombre, areas, ids]) => ({ nombre, areas, simuladores: ids.map(id => ({ id, cursos: CURSOS[`./${id}/cursos.js`], ...FICHAS[`./${id}/index.js`] })) }));
export const SIMULADORES = MATERIAS.flatMap(m => m.simuladores);
