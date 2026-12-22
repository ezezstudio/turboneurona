/* Curso elegido (4.º, 5.º o 6.º). Va en la dirección: #/luna?curso=6 */
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export const CURSOS = [4, 5, 6].map(id => ({ id, nombre: `${id}.º` }));
/* '4.º a 6.º' -> [4, 5, 6]; '5.º y 6.º' -> [5, 6]; '6.º' -> [6] */
export function cursosDe(texto) {
  const n = texto.match(/\d/g).map(Number);
  return CURSOS.map(c => c.id).filter(c => c >= n[0] && c <= n.at(-1));
}
const vale = v => CURSOS.some(c => c.id === Number(v)) ? Number(v) : null;

/* Curso de la dirección, o null si no se ha elegido. Se puede cambiar. */
export function useCurso() {
  const ruta = useRoute(), rutas = useRouter();
  return computed({
    get: () => vale(ruta.query.curso),
    set: curso => { rutas.replace({ query: { ...ruta.query, curso: curso || undefined } }); },
  });
}
/* Curso con el que se ve una actividad: el elegido o el primero de los recomendados */
export function useCursoDe(ficha) {
  const curso = useCurso();
  return computed({ get: () => curso.value ?? (ficha.value ? cursosDe(ficha.value.curso)[0] : 4), set: v => { curso.value = v; } });
}
