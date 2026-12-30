/* Une los catálogos de los tres niveles. Cada actividad es una carpeta, <nivel>/<nombre>/, y esa es también su dirección.
   Su index.js lleva la ficha: { titulo, curso, texto } y además
     simulador: true, si imita algo real y responde a lo que se cambia: así se llama en su título y en los buscadores;
     pagina y dibujo, si tiene su propia página de Vue y su dibujo de portada;
     lab, si es un dibujo con mandos (lo pinta Laboratorio.vue);
     taller, si son varias actividades (lo pinta Taller.vue).
   Las explicaciones de cada curso van en `cursos`, o en un archivo cursos.js.

   Aquí solo está lo que hace falta para las listas: { id, nivel, titulo, curso, texto, simulador }.
   El resto se descarga con cargaFicha o cargaSimulador. */
import fichas from 'virtual:fichas';
import { NIVELES } from './niveles.js';
import primaria from './primaria/catalogo.js';
import eso from './eso/catalogo.js';
import bachillerato from './bachillerato/catalogo.js';

const INDICES = import.meta.glob('./*/*/index.js', { import: 'default' });
const CURSOS = import.meta.glob('./*/*/cursos.js', { import: 'default' });

/** Todo lo que hay en su index.js. Basta para su imagen de portada. */
export const cargaFicha = async id => ({ id, nivel: id.split('/')[0], ...(await INDICES[`./${id}/index.js`]()) });
/** La ficha con las explicaciones de cada curso, para abrir su página. */
export async function cargaSimulador(id) {
  const [ficha, cursos] = await Promise.all([cargaFicha(id), CURSOS[`./${id}/cursos.js`]?.()]);
  return { cursos, ...ficha };
}

const LISTAS = { primaria, eso, bachillerato };
/* { primaria: { areas, materias: [{ nombre, areas, simuladores }] }, … } */
export const CATALOGO = Object.fromEntries(
  NIVELES.map(({ id: nivel }) => [
    nivel,
    {
      areas: LISTAS[nivel].areas,
      materias: LISTAS[nivel].materias.map(([nombre, areas, carpetas]) => ({
        nombre,
        areas,
        simuladores: carpetas.map(c => ({
          id: `${nivel}/${c}`,
          nivel,
          ...fichas[`${nivel}/${c}`],
        })),
      })),
    },
  ]),
);
/* Una actividad puede salir en dos materias, pero solo cuenta una vez */
export const simuladoresDe = nivel => [
  ...new Map(CATALOGO[nivel].materias.flatMap(m => m.simuladores).map(s => [s.id, s])).values(),
];
export const SIMULADORES = NIVELES.flatMap(n => simuladoresDe(n.id));
