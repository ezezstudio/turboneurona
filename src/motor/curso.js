/* Curso elegido dentro de un nivel. Va en la dirección: /primaria/luna/?curso=6 o /eso/?curso=3 */
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { nivelDe } from '../simuladores/niveles.js';

export const comoOpciones = cursos => cursos.map(id => ({ id, nombre: `${id}.º` }));
/* '4.º a 6.º' -> [4, 5, 6]; '2.º y 4.º' -> [2, 4]; '6.º' -> [6] */
export function cursosDe({ curso, nivel }) {
  const n = curso.match(/\d/g).map(Number);
  return nivelDe(nivel).cursos.filter(c => (curso.includes(' a ') ? c >= n[0] && c <= n[1] : n.includes(c)));
}
/* Cursos para los que hay explicación. El selector de una actividad solo enseña esos. */
export const explicados = ficha =>
  Object.keys(ficha?.cursos ?? {})
    .filter(k => /^\d$/.test(k))
    .map(Number);

/* Curso de la dirección, o null si no se ha elegido. Se puede cambiar. */
export function useCurso() {
  const ruta = useRoute(),
    rutas = useRouter();
  return computed({
    get: () => Number(ruta.query.curso) || null,
    set: curso => {
      rutas.replace({ query: { ...ruta.query, curso: curso || undefined } });
    },
  });
}
/* Curso con el que se ve una actividad: el elegido, si tiene explicación, o el primero de los recomendados */
export function useCursoDe(ficha) {
  const curso = useCurso();
  return computed({
    get: () => {
      const f = ficha.value;
      if (!f) return null;
      return explicados(f).includes(curso.value) ? curso.value : cursosDe(f)[0];
    },
    set: v => {
      curso.value = v;
    },
  });
}
