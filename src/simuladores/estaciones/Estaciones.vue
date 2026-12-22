<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import Button from 'primevue/button';
import SelectButton from 'primevue/selectbutton';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import Deslizador from '../../componentes/Deslizador.vue';
import Misiones from '../../componentes/Misiones.vue';
import { bucle, numero } from '../../motor/lienzo.js';
import { EJE_REAL, LUGARES, calcula, explica, fecha, mod, reloj } from './astronomia.js';
import { MISIONES } from './misiones.js';
import { creaEscenas } from './escenas.js';

/* ut = hora solar (0 a 24) en el meridiano 0; así, al cambiar de lugar la
   Tierra no se mueve y la hora cambia sola.
   recorrido = días avanzados sin inclinación (para la misión 5). */
const E = reactive({ dia: 95, ut: 10.25, eje: EJE_REAL, lugar: LUGARES[0], gira: false, traslada: false, recorrido: 0 });
const c = computed(() => calcula(E));
const texto = computed(() => explica(E, c.value));
const pestana = ref('pasa');
const orbita = ref(), globo = ref(), suelo = ref(), misiones = ref();

function avanza(d) {
  /* al arrastrar se puede cruzar el fin de año */
  if (d > 182) d -= 365; else if (d < -182) d += 365;
  E.dia = mod(E.dia + d, 365);
  E.recorrido = E.eje < 1 ? E.recorrido + Math.abs(d) : 0;
}
const dia = computed({ get: () => Math.floor(E.dia), set: v => { E.traslada = false; avanza(v - Math.floor(E.dia)); } });
const hora = computed({
  get: () => Math.floor(c.value.hora * 60 + 1e-6),
  set: v => { E.gira = false; E.ut = mod(v / 60 - E.lugar.lon / 15, 24); },
});
const eje = computed({ get: () => E.eje, set: v => { E.eje = v; if (v >= 1) E.recorrido = 0; } });
const horasLuz = computed(() => {
  const m = Math.round(c.value.horasLuz * 60);
  return `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
});

let sucio = true, escenas, para, espera;
/* Las misiones se comprueban cuando la Tierra lleva un momento quieta,
   para no dar por buena una posición por la que solo se pasa. */
watch(E, () => {
  sucio = true;
  clearTimeout(espera);
  espera = setTimeout(revisa, 500);
}, { flush: 'sync' });
watch(pestana, () => nextTick(revisa));
function revisa() {
  if (pestana.value === 'misiones') misiones.value?.comprueba({ ...E, ...c.value });
}

onMounted(() => {
  escenas = creaEscenas(E, { orbita: orbita.value, globo: globo.value, suelo: suelo.value }, avanza, () => { sucio = true; });
  document.fonts.ready.then(() => { sucio = true; });
  para = bucle(dt => {
    if (E.gira) {
      E.ut += dt * 24 / 10; /* un día en 10 segundos */
      if (E.ut >= 24) { E.ut -= 24; if (!E.traslada) avanza(1); }
    }
    if (E.traslada) {
      avanza(dt * 365 / 24); /* un año en 24 segundos */
      if (E.recorrido >= 360) revisa();
    }
    if (!sucio) return;
    sucio = false;
    escenas.pinta(c.value);
  });
});
onBeforeUnmount(() => { clearTimeout(espera); para(); escenas.suelta(); });
</script>

<template>
  <main class="simulador">
    <section class="escena">
      <div class="titular">
        <h1>La Tierra y las estaciones</h1>
        <SelectButton v-model="E.lugar" class="lugares" :options="LUGARES" option-label="boton" data-key="id" :allow-empty="false" aria-label="Elige un lugar de la Tierra" />
      </div>

      <div class="doble">
        <div>
          <h2>Traslación: la vuelta al Sol</h2>
          <canvas ref="orbita" class="alto" role="img" aria-label="La Tierra en su camino alrededor del Sol"></canvas>
          <div class="mando">
            <Button :icon="E.traslada ? 'pi pi-pause' : 'pi pi-play'" :label="E.traslada ? 'Parar' : 'Dar la vuelta'" @click="E.traslada = !E.traslada" />
            <Deslizador v-model="dia" nombre="Día" :valor="fecha(E.dia)" :min="0" :max="364" />
          </div>
        </div>
        <div>
          <h2>Rotación: el giro sobre sí misma</h2>
          <canvas ref="globo" class="alto" role="img" aria-label="La Tierra de cerca: medio globo con luz y medio a oscuras"></canvas>
          <div class="mando">
            <Button :icon="E.gira ? 'pi pi-pause' : 'pi pi-play'" :label="E.gira ? 'Parar' : 'Girar'" @click="E.gira = !E.gira" />
            <Deslizador v-model="hora" nombre="Hora del Sol" :valor="reloj(c.hora)" :min="0" :max="1439" :step="1" />
          </div>
        </div>
      </div>

      <h2>El cielo desde {{ E.lugar.ciudad }}: {{ c.altura > 0 ? 'es de día' : 'es de noche' }}</h2>
      <canvas ref="suelo" class="bajo" role="img" aria-label="El camino del Sol por el cielo visto desde el suelo"></canvas>
    </section>

    <aside class="lateral">
      <Tabs v-model:value="pestana">
        <TabList><Tab value="pasa">Qué pasa</Tab><Tab value="misiones">Misiones</Tab><Tab value="mas">Saber más</Tab></TabList>
        <TabPanels>
          <TabPanel value="pasa">
            <div aria-live="polite"><h2 class="estacion">{{ texto[0] }}</h2><p>{{ texto[1] }}</p></div>
            <dl class="datos">
              <div><dt>Horas de luz</dt><dd>{{ horasLuz }}</dd></div>
              <div><dt>Altura del Sol a mediodía</dt><dd>{{ c.mediodia > 0 ? `${numero(c.mediodia)}° de 90°` : 'No sale' }}</dd></div>
            </dl>
            <div class="veinticuatro" aria-hidden="true">
              <i :style="{ left: `${(12 - c.horasLuz / 2) / 24 * 100}%`, width: `${c.horasLuz / 24 * 100}%` }"></i>
              <b :style="{ left: `${c.hora / 24 * 100}%` }"></b>
            </div>
            <div class="marcas" aria-hidden="true"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>
            <div class="inclina">
              <h2>¿Y si la Tierra no estuviera inclinada?</h2>
              <p>La Tierra gira un poco torcida, siempre hacia el mismo lado. Cambia la inclinación y mira qué les pasa a las estaciones.</p>
              <Deslizador v-model="eje" nombre="Inclinación" :valor="`${numero(E.eje, 1)}°`" :min="0" :max="45" :step="0.1" />
              <Button label="Volver a la real" icon="pi pi-undo" severity="secondary" :disabled="Math.abs(E.eje - EJE_REAL) < 0.05" @click="eje = EJE_REAL" />
            </div>
          </TabPanel>
          <TabPanel value="misiones"><Misiones ref="misiones" :lista="MISIONES" /></TabPanel>
          <TabPanel value="mas">
            <div class="mas">
              <h2>No es por estar más cerca del Sol</h2>
              <p>La Tierra está un poco más cerca del Sol a principios de enero, ¡y en España es invierno! Lo que cuenta es hacia dónde se inclina tu parte de la Tierra.</p>
              <h2>En la realidad gira mucho más</h2>
              <p>Aquí puedes mover el día y el giro por separado. En la realidad la Tierra gira unas 365 veces sobre sí misma mientras da una vuelta al Sol. Los tamaños y las distancias tampoco son los de verdad.</p>
              <h2>La hora del Sol</h2>
              <p>A las 12:00 el Sol está en su punto más alto. El reloj de casa suele ir adelantado: en España, una hora o más.</p>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </aside>
  </main>
</template>

<style scoped>
h2 { font-size: 1.05rem; margin-bottom: 8px; }
.doble { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 20px; margin-bottom: 16px; }
canvas { border-radius: 6px; }
.alto { height: 330px; }
.bajo { height: 230px; }
.mando { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 20px; align-items: center; margin-top: 12px; }
.lugares { flex-wrap: wrap; }
.estacion { font-size: 1.5rem; }
.datos { margin-top: 12px; }
.veinticuatro { position: relative; height: 18px; margin-top: 16px; border-radius: 4px; background: #24346b; overflow: hidden; }
.veinticuatro i { position: absolute; top: 0; bottom: 0; background: #ffc928; }
.veinticuatro b { position: absolute; top: 0; bottom: 0; width: 4px; margin-left: -2px; background: #d93a3a; box-shadow: 0 0 0 1px #fff; }
.marcas { display: flex; justify-content: space-between; font-size: .85rem; color: var(--p-surface-600); }
.inclina { display: grid; gap: 12px; justify-items: start; margin-top: 28px; }
.inclina h2 { margin: 0; }
.inclina :deep(.deslizador) { width: 100%; }
.mas p { margin-bottom: 20px; }
@media (max-width: 760px) {
  .doble { grid-template-columns: minmax(0, 1fr); }
  .alto { height: 310px; }
  .lugares :deep(.p-togglebutton) { flex: 1 1 45%; border-radius: 0; }
}
</style>
