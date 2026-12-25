/* Por qué misión se va, cuáles están hechas y qué aviso toca. Lo comparten las dos formas de enseñarlas:
   Misiones.vue, en su pestaña, y BarraMision.vue, en pantallas estrechas. Quien decide cuándo comprobar es Simulador.vue.
   lista = [{ texto, pista, logro, prueba(estado) -> bool }]
   Opcionales: alInstante (no espera a que todo esté quieto) y deTocar (avisa si se toca lo que no es). */
import { computed, reactive, ref } from 'vue';

export function useMisiones(lista) {
  const actual = ref(0);
  const hechas = ref(new Set());
  const lograda = ref(false);
  const aviso = ref(null);
  const mision = computed(() => lista[actual.value]);
  const todas = computed(() => hechas.value.size === lista.length);

  function ir(i) {
    actual.value = i;
    lograda.value = false;
    aviso.value = null;
  }
  function siguiente() {
    if (todas.value) hechas.value = new Set();
    ir(lista.findIndex((_, i) => !hechas.value.has(i)));
  }
  function comprueba(estado) {
    if (lograda.value || !mision.value.prueba(estado)) return false;
    lograda.value = true;
    hechas.value = new Set(hechas.value).add(actual.value);
    aviso.value = {
      tipo: 'success',
      texto: mision.value.logro + (todas.value ? ' Has completado todas las misiones.' : ''),
    };
    return true;
  }
  function corrige(texto) {
    if (!lograda.value) aviso.value = { tipo: 'warn', texto };
  }
  function pista() {
    aviso.value = { tipo: 'info', texto: mision.value.pista };
  }
  return reactive({ lista, actual, hechas, lograda, aviso, mision, todas, ir, siguiente, comprueba, corrige, pista });
}
