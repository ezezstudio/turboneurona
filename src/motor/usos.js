/* Funciones de Vue que comparten los simuladores. */
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bucle } from './lienzo.js';

/* Llama a paso(segundos) en cada fotograma mientras la página está abierta. */
export function useReloj(paso) {
  let para;
  onMounted(() => {
    para = bucle(paso);
  });
  onBeforeUnmount(() => para());
}

/* Ancho en píxeles de un elemento, para dibujos SVG que se adaptan. */
export function useAncho(elemento, inicial = 600) {
  const ancho = ref(inicial);
  let vigia;
  onMounted(() => {
    vigia = new ResizeObserver(([e]) => {
      if (e.contentRect.width) ancho.value = e.contentRect.width;
    });
    vigia.observe(elemento.value);
  });
  onBeforeUnmount(() => vigia.disconnect());
  return ancho;
}

/* Si la pantalla es estrecha y la página va en una sola columna. El ancho es el mismo que en estilo.css. */
export function useEstrecha() {
  const consulta = matchMedia('(max-width: 1080px)'),
    estrecha = ref(consulta.matches),
    cambia = () => {
      estrecha.value = consulta.matches;
    };
  consulta.addEventListener('change', cambia);
  onBeforeUnmount(() => consulta.removeEventListener('change', cambia));
  return estrecha;
}

export const plural = (n, uno, varios) =>
  `${n.toLocaleString('es-ES', { useGrouping: 'always' })} ${n === 1 ? uno : varios}`;
export const limita = (x, a, b) => Math.max(a, Math.min(b, x));
