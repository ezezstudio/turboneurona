<script setup>
/* Página de un simulador: escena a la izquierda y pestañas a la derecha.
   Las pestañas «Explicación» y «Misiones» están en todos.
   Las explicaciones del curso elegido salen de cursos.js, en la carpeta de cada simulador:
   primero la idea, después el hueco #mas, que es para todos, y al final los detalles que se añaden desde cada curso (mas5, mas6…).
   estado() devuelve lo que necesitan las misiones; se comprueban solas cuando
   lleva un momento sin cambiar, o al instante si la misión tiene `alInstante`. */
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { useRoute } from 'vue-router';
import Misiones from './Misiones.vue';
import { cursosDe, useCursoDe } from '../motor/curso.js';
import { nivelDe } from '../simuladores/niveles.js';

const props = defineProps({
  titulo: String /* si falta, el de la ficha */,
  pestana: { type: String, default: 'Qué pasa' },
  misiones: { type: Array, required: true },
  estado: { type: Function, required: true },
});
const { ficha: esta } = useRoute().meta,
  ficha = computed(() => esta),
  curso = useCursoDe(ficha);
const idea = computed(() => ficha.value?.cursos?.[curso.value]);
const detalles = computed(() =>
  nivelDe(ficha.value.nivel)
    .cursos.filter(c => c <= curso.value)
    .flatMap(c => ficha.value?.cursos?.[`mas${c}`] || []),
);
const fuera = computed(() => ficha.value && !cursosDe(ficha.value).includes(curso.value));
const abierta = ref('principal'),
  panel = ref();
let espera;

const enMisiones = () => abierta.value === 'misiones';
function revisa() {
  if (enMisiones()) panel.value?.comprueba(props.estado());
}
/* Hay estados que se recalculan en cada fotograma sin que cambie nada */
const llano = v => Array.isArray(v) || v?.constructor === Object;
/* Si es el mismo objeto, puede haber cambiado por dentro: se da por distinto */
const igual = (a, b) =>
  a !== b ? llano(a) && llano(b) && JSON.stringify(a) === JSON.stringify(b) : typeof a !== 'object' || a === null;
watch(
  () => props.estado(),
  (e, antes) => {
    if (Object.keys(e).every(k => igual(e[k], antes[k]))) return;
    if (enMisiones() && panel.value?.mision.alInstante) panel.value.comprueba(e);
    clearTimeout(espera);
    espera = setTimeout(revisa, 500);
  },
);
watch(abierta, () => nextTick(revisa));
onBeforeUnmount(() => clearTimeout(espera));

/* Para misiones de «toca lo que…»: da la respuesta por buena o avisa del fallo. */
function responde(extra, fallo) {
  if (enMisiones() && !panel.value.comprueba({ ...props.estado(), ...extra }) && fallo && panel.value.mision.deTocar)
    panel.value.corrige(fallo);
}
defineExpose({ responde });
</script>

<template>
  <main class="simulador">
    <section class="escena">
      <div class="titular">
        <h1>{{ titulo ?? ficha.titulo }}</h1>
        <slot name="titular" />
      </div>
      <slot />
    </section>
    <aside class="lateral">
      <Tabs v-model:value="abierta">
        <TabList>
          <Tab value="principal">{{ pestana }}</Tab>
          <Tab value="mas">Explicación</Tab>
          <Tab value="misiones">Misiones</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="principal"><slot name="principal" :curso="curso" /></TabPanel>
          <TabPanel value="mas"
            ><div class="mas">
              <template v-if="idea"
                ><h2 class="lema">Explicación de {{ curso }}.º</h2>
                <p v-if="fuera" class="nota">Esta actividad está pensada sobre todo para {{ ficha.curso }}.</p>
                <p v-for="p in idea" :key="p">{{ p }}</p></template
              >
              <slot name="mas" :curso="curso" />
              <template v-for="[t, p] in detalles" :key="t"
                ><h2>{{ t }}</h2>
                <p>{{ p }}</p></template
              >
            </div></TabPanel
          >
          <TabPanel value="misiones"><Misiones ref="panel" :lista="misiones" /></TabPanel>
        </TabPanels>
      </Tabs>
    </aside>
  </main>
</template>
