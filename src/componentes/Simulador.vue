<script setup>
/* Página de un simulador: escena a la izquierda y pestañas a la derecha.
   Las pestañas «Explicación» y «Misiones» están en todos.
   En pantallas estrechas no hay pestañas: la misión va en una barra fija abajo, la explicación se abre en un panel,
   lo que está pasando queda debajo de los mandos y el dibujo no se va de la vista al bajar.
   Las explicaciones del curso elegido salen de cursos.js, en la carpeta de cada simulador:
   primero la idea, después el hueco #mas, que es para todos, y al final los detalles que se añaden desde cada curso (mas5, mas6…).
   estado() devuelve lo que necesitan las misiones; se comprueban solas cuando
   lleva un momento sin cambiar, o al instante si la misión tiene `alInstante`. */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import Button from 'primevue/button';
import Drawer from 'primevue/drawer';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import { useRoute } from 'vue-router';
import BarraMision from './BarraMision.vue';
import Explicacion from './Explicacion.vue';
import Misiones from './Misiones.vue';
import { comoOpciones, explicados, useCursoDe } from '../motor/curso.js';
import { useMisiones } from '../motor/misiones.js';
import { useEstrecha } from '../motor/usos.js';

const props = defineProps({
  titulo: String /* si falta, el de la ficha */,
  pestana: { type: String, default: 'Qué pasa' },
  misiones: { type: Array, required: true },
  estado: { type: Function, required: true },
});
const { ficha: esta } = useRoute().meta,
  ficha = computed(() => esta),
  curso = useCursoDe(ficha);
const cursos = computed(() => comoOpciones(explicados(ficha.value)));
const estrecha = useEstrecha(),
  m = useMisiones(props.misiones);
const abierta = ref('principal'),
  explica = ref(false);
let espera;

/* Con pestañas, solo se comprueba si está abierta la suya */
const enMisiones = () => estrecha.value || abierta.value === 'misiones';
function revisa() {
  if (enMisiones()) m.comprueba(props.estado());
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
    if (enMisiones() && m.mision.alInstante) m.comprueba(e);
    clearTimeout(espera);
    espera = setTimeout(revisa, 500);
  },
);
watch([abierta, estrecha, () => m.actual], () => nextTick(revisa));
onBeforeUnmount(() => clearTimeout(espera));

/* Para misiones de «toca lo que…»: da la respuesta por buena o avisa del fallo. */
function responde(extra, fallo) {
  if (enMisiones() && !m.comprueba({ ...props.estado(), ...extra }) && fallo && m.mision.deTocar) m.corrige(fallo);
}
defineExpose({ responde });

/* Si solo hay un dibujo y ocupa menos de la mitad de la pantalla, se queda arriba mientras se baja por los mandos */
const escena = ref();
let vigia;
function fija() {
  const dibujos = escena.value.querySelectorAll(':scope > :is(.lienzo, .lamina)');
  for (const d of dibujos)
    d.classList.toggle('fijo', estrecha.value && dibujos.length === 1 && d.clientHeight < innerHeight * 0.45);
}
onMounted(() => {
  vigia = new ResizeObserver(fija);
  vigia.observe(escena.value);
});
onBeforeUnmount(() => vigia.disconnect());
</script>

<template>
  <main class="simulador" :class="{ estrecha }">
    <section ref="escena" class="escena">
      <div class="titular">
        <h1>{{ titulo ?? ficha.titulo }}</h1>
        <Button
          v-if="estrecha"
          class="explica"
          label="Explicación"
          icon="pi pi-book"
          severity="secondary"
          @click="explica = true"
        />
        <slot name="titular" />
      </div>
      <slot />
    </section>
    <aside class="lateral">
      <template v-if="estrecha">
        <p class="rotulo">{{ pestana }}</p>
        <slot name="principal" :curso="curso" />
      </template>
      <Tabs v-else v-model:value="abierta">
        <TabList>
          <Tab value="principal">{{ pestana }}</Tab>
          <Tab value="mas">Explicación</Tab>
          <Tab value="misiones">Misiones</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="principal"><slot name="principal" :curso="curso" /></TabPanel>
          <TabPanel value="mas"
            ><Explicacion :ficha="ficha" :curso="curso"><slot name="mas" :curso="curso" /></Explicacion
          ></TabPanel>
          <TabPanel value="misiones"><Misiones :m="m" /></TabPanel>
        </TabPanels>
      </Tabs>
    </aside>
    <template v-if="estrecha">
      <BarraMision :m="m" />
      <Drawer v-model:visible="explica" position="bottom" class="panel-explicacion" header="Explicación" block-scroll>
        <div v-if="cursos.length > 1" class="curso">
          <span>Curso</span><Opciones v-model="curso" :opciones="cursos" etiqueta="Curso de las explicaciones" />
        </div>
        <Explicacion :ficha="ficha" :curso="curso"><slot name="mas" :curso="curso" /></Explicacion>
      </Drawer>
    </template>
  </main>
</template>
