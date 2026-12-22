<script setup>
/* Página de un simulador: escena a la izquierda y pestañas a la derecha.
   La última pestaña fija es «Misiones»; detrás va «Saber más» si se usa ese hueco.
   estado() devuelve lo que necesitan las misiones; se comprueban solas cuando
   lleva un momento sin cambiar, o al instante si la misión tiene `alInstante`. */
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import Misiones from './Misiones.vue';

const props = defineProps({
  titulo: String,
  pestana: { type: String, default: 'Qué pasa' },
  misiones: { type: Array, required: true },
  estado: { type: Function, required: true },
});
const abierta = ref('principal'), panel = ref();
let espera;

const enMisiones = () => abierta.value === 'misiones';
function revisa() { if (enMisiones()) panel.value?.comprueba(props.estado()); }
watch(() => props.estado(), e => {
  if (enMisiones() && panel.value?.mision.alInstante) panel.value.comprueba(e);
  clearTimeout(espera);
  espera = setTimeout(revisa, 500);
});
watch(abierta, () => nextTick(revisa));
onBeforeUnmount(() => clearTimeout(espera));

/* Para misiones de «toca lo que…»: da la respuesta por buena o avisa del fallo. */
function responde(extra, fallo) {
  if (enMisiones() && !panel.value.comprueba({ ...props.estado(), ...extra }) && fallo && panel.value.mision.deTocar) panel.value.corrige(fallo);
}
defineExpose({ responde });
</script>

<template>
  <main class="simulador">
    <section class="escena">
      <div class="titular"><h1>{{ titulo }}</h1><slot name="titular" /></div>
      <slot />
    </section>
    <aside class="lateral">
      <Tabs v-model:value="abierta">
        <TabList>
          <Tab value="principal">{{ pestana }}</Tab>
          <Tab value="misiones">Misiones</Tab>
          <Tab v-if="$slots.mas" value="mas">Saber más</Tab>
        </TabList>
        <TabPanels>
          <TabPanel value="principal"><slot name="principal" /></TabPanel>
          <TabPanel value="misiones"><Misiones ref="panel" :lista="misiones" /></TabPanel>
          <TabPanel v-if="$slots.mas" value="mas"><div class="mas"><slot name="mas" /></div></TabPanel>
        </TabPanels>
      </Tabs>
    </aside>
  </main>
</template>
