<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue';
import Button from 'primevue/button';
import InputNumber from 'primevue/inputnumber';
import SelectButton from 'primevue/selectbutton';
import Tab from 'primevue/tab';
import TabList from 'primevue/tablist';
import TabPanel from 'primevue/tabpanel';
import TabPanels from 'primevue/tabpanels';
import Tabs from 'primevue/tabs';
import Deslizador from '../../componentes/Deslizador.vue';
import Misiones from '../../componentes/Misiones.vue';
import { bucle, calma, numero } from '../../motor/lienzo.js';
import { LEYENDAS, PLANETAS, VELOCIDADES } from './planetas.js';
import { MISIONES } from './misiones.js';
import { creaEscena } from './escena.js';

const VISTAS = [
  { id: 'orbitas', nombre: 'Órbitas' },
  { id: 'distancias', nombre: 'Distancias reales' },
  { id: 'tamanos', nombre: 'Tamaños reales' },
];
const estado = reactive({ vista: 'orbitas', elegido: 'tierra', uaVisibles: 31 });
/* El tiempo cambia en cada fotograma: fuera de lo reactivo */
const tiempo = { dias: 0, giro: 0 };
const andando = ref(!calma), paso = ref(3), lupa = ref(0), edad = ref(8), reloj = ref(''), pestana = ref('planeta');
const cielo = ref(), retrato = ref(), misiones = ref();

const planeta = computed(() => PLANETAS.find(p => p.id === estado.elegido));
const deNombre = p => p.id === 'tierra' ? 'la Tierra' : p.nombre;
const plural = (n, uno, varios) => `${numero(n)} ${n === 1 ? uno : varios}`;
const duracion = d => d < 700 ? `${numero(d)} días` : `${numero(d / 365.25)} años`;

const velocidadTexto = computed(() => {
  const v = VELOCIDADES[paso.value];
  return '1 segundo = ' + (v < 365 ? plural(v, 'día', 'días') : plural(Math.round(v / 365.25), 'año', 'años'));
});
const lupaTexto = computed(() => {
  const u = estado.uaVisibles;
  return 'Se ve hasta ' + (u > 20 ? 'Neptuno' : u > 9.7 ? 'Saturno' : u > 5.4 ? 'Júpiter' : 'Marte');
});
const datos = computed(() => {
  const p = planeta.value, veces = p.diametro / 12756;
  return [
    ['Da la vuelta al Sol en', duracion(p.ano)],
    ['De un amanecer a otro', p.dia],
    ['Tamaño', p.id === 'tierra' ? `${numero(p.diametro)} km de ancho`
      : veces > 1.5 ? `${numero(veces, veces < 5 ? 1 : 0)} veces la Tierra`
      : veces > 0.9 ? 'Casi como la Tierra' : veces > 0.45 ? 'La mitad que la Tierra' : 'Menos de media Tierra'],
    ['Distancia al Sol', `${numero(p.distancia)} millones de km`],
    ['La luz del Sol tarda', p.luz],
    ['Temperatura', p.calor],
    ['Lunas', p.lunas],
  ];
});
const edadTexto = computed(() => {
  const p = planeta.value;
  if (!edad.value) return 'Escribe tu edad.';
  if (p.id === 'tierra') return `Has dado ${plural(edad.value, 'vuelta', 'vueltas')} al Sol. Elige otro planeta y mira qué edad tendrías.`;
  const alli = Math.floor(edad.value * 365.25 / p.ano);
  return alli < 1 ? `En ${p.nombre} aún no habrías cumplido 1 año.` : `En ${p.nombre} habrías cumplido ${plural(alli, 'año', 'años')}.`;
});

function elige(id) {
  estado.elegido = id;
  if (pestana.value !== 'misiones') return;
  /* En «Distancias reales» la misión es otra: ahí tocar un planeta no es responder */
  if (!misiones.value.comprueba({ tocado: id, ...estado }) && estado.vista !== 'distancias') {
    misiones.value.corrige(`Has tocado ${deNombre(planeta.value)}. No es la respuesta: prueba con otro.`);
  }
}

/* Se escucha el clic, y no el cambio de valor, para que volver a tocar el
   planeta ya elegido también cuente como respuesta a una misión. */
function pulsa(ev) {
  const boton = ev.target.closest('button');
  if (boton) elige(PLANETAS[[...boton.parentElement.children].indexOf(boton)].id);
}

watch(lupa, t => { estado.uaVisibles = 31 * Math.pow(1.7 / 31, t / 100); });
watch(() => [estado.vista, estado.uaVisibles, pestana.value], () => nextTick(() => {
  if (pestana.value === 'misiones') misiones.value?.comprueba({ tocado: null, ...estado });
}));

let sucio = true, escena, para;
watch(estado, () => { sucio = true; });
onMounted(() => {
  const E = {
    get vista() { return estado.vista; }, get elegido() { return estado.elegido; }, get uaVisibles() { return estado.uaVisibles; },
    get dias() { return tiempo.dias; }, get giro() { return tiempo.giro; },
  };
  escena = creaEscena(E, { cielo: cielo.value, retrato: retrato.value }, elige, () => { sucio = true; });
  document.fonts.ready.then(() => { sucio = true; });
  para = bucle(dt => {
    if (andando.value) {
      if (estado.vista !== 'tamanos') tiempo.dias += dt * VELOCIDADES[paso.value];
      tiempo.giro += dt * 0.5;
    }
    if (!andando.value && !sucio) return;
    sucio = false;
    escena.pinta();
    const anos = Math.floor(tiempo.dias / 365.25), resto = Math.floor(tiempo.dias % 365.25);
    reloj.value = `Han pasado ${anos ? plural(anos, 'año', 'años') + ' y ' : ''}${plural(resto, 'día', 'días')}`;
  });
});
onBeforeUnmount(() => { para(); escena.suelta(); });
</script>

<template>
  <main class="simulador">
    <section class="escena">
      <div class="titular">
        <h1>El sistema solar</h1>
        <SelectButton v-model="estado.vista" :options="VISTAS" option-label="nombre" option-value="id" :allow-empty="false" aria-label="Qué quieres ver" />
      </div>

      <canvas ref="cielo" class="cielo" role="img" aria-label="Los ocho planetas alrededor del Sol. Debajo puedes elegir cada planeta."></canvas>

      <SelectButton class="planetas" :model-value="estado.elegido" :options="PLANETAS" option-label="nombre" option-value="id"
        aria-label="Elige un planeta" :allow-empty="false" @click="pulsa">
        <template #option="{ option }">
          <span class="opcion"><i :style="{ background: option.color }"></i>{{ option.nombre }}</span>
        </template>
      </SelectButton>

      <div v-if="estado.vista !== 'tamanos'" class="mandos">
        <Button :icon="andando ? 'pi pi-pause' : 'pi pi-play'" :label="andando ? 'Pausa' : 'Seguir'" @click="andando = !andando" />
        <span class="reloj">{{ reloj }}</span>
        <Deslizador v-model="paso" nombre="Velocidad" :valor="velocidadTexto" :min="0" :max="6" />
        <Deslizador v-if="estado.vista === 'distancias'" v-model="lupa" nombre="Lupa" :valor="lupaTexto" :min="0" :max="100" />
      </div>
      <p class="nota">{{ LEYENDAS[estado.vista] }}</p>
    </section>

    <aside class="lateral">
      <Tabs v-model:value="pestana">
        <TabList><Tab value="planeta">Planeta</Tab><Tab value="misiones">Misiones</Tab></TabList>
        <TabPanels>
          <TabPanel value="planeta">
            <div class="cabeza"><canvas ref="retrato" aria-hidden="true"></canvas><h2>{{ planeta.nombre }}</h2></div>
            <p class="dato">{{ planeta.dato }}</p>
            <dl class="datos"><div v-for="[a, b] in datos" :key="a"><dt>{{ a }}</dt><dd>{{ b }}</dd></div></dl>
            <div class="edad">
              <label for="edad">¿Cuántos años tienes?</label>
              <InputNumber v-model="edad" input-id="edad" :min="1" :max="120" show-buttons button-layout="horizontal" :input-style="{ width: '3.5rem', textAlign: 'center' }">
                <template #incrementicon><span class="pi pi-plus" /></template>
                <template #decrementicon><span class="pi pi-minus" /></template>
              </InputNumber>
              <p aria-live="polite">{{ edadTexto }}</p>
            </div>
          </TabPanel>
          <TabPanel value="misiones"><Misiones ref="misiones" :lista="MISIONES" /></TabPanel>
        </TabPanels>
      </Tabs>
    </aside>
  </main>
</template>

<style scoped>
.cielo { height: clamp(360px, calc(100vh - 380px), 640px); border-radius: 6px; }
.planetas { display: flex; margin: 12px 0 18px; }
.planetas :deep(.p-togglebutton) { flex: 1 1 0; padding: 4px; }
.planetas :deep(.p-togglebutton-content) { width: 100%; padding: 6px 2px; }
.opcion { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; }
.opcion i { width: 14px; height: 14px; border-radius: 50%; flex: none; }
.mandos { display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: center; margin-bottom: 14px; }
.mandos > :deep(.deslizador) { flex: 1 1 220px; }
.reloj { min-width: 11em; font-variant-numeric: tabular-nums; }
.nota { max-width: 75ch; }
.cabeza { display: flex; align-items: center; gap: 16px; }
.cabeza canvas { width: 104px; height: 104px; background: #080c18; border-radius: 6px; }
.cabeza h2 { font-size: 1.5rem; }
.dato { margin: 14px 0; }
.edad { display: grid; gap: 8px; justify-items: start; margin-top: 20px; }
.edad label { font-weight: 700; }

@media (max-width: 1240px) {
  .planetas { flex-wrap: wrap; }
  .planetas :deep(.p-togglebutton) { flex: 1 1 24%; border-radius: 0; }
}
@media (max-width: 640px) {
  .cielo { height: 360px; }
  .opcion { flex-direction: column; gap: 4px; font-size: .95rem; }
  .mandos > :deep(.deslizador) { flex-basis: 100%; }
}
</style>
