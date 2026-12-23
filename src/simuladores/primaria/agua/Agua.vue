<script setup>
import { computed, reactive, ref } from 'vue';
import Button from 'primevue/button';
import Deslizador from '../../../componentes/Deslizador.vue';
import Escena from '../../../componentes/Escena.vue';
import Simulador from '../../../componentes/Simulador.vue';
import { calma } from '../../../motor/lienzo.js';
import { useReloj } from '../../../motor/usos.js';
import { ESTADOS, creaGotas, mueve, reparto } from './modelo.js';
import { MISIONES } from './misiones.js';
import { paisaje } from './escena.js';

const NOMBRES = {
  mar: 'En el mar',
  aire: 'En el aire',
  nieve: 'En la nieve',
  rio: 'En los ríos',
  tierra: 'Bajo tierra',
};
const E = reactive({ sol: 60, viento: 50, temperatura: 8, seguida: 1, anda: !calma, deshielo: false });
/* Las gotas cambian en cada fotograma: `cuadro` avisa de que hay que repintar */
const gotas = creaGotas(110),
  cuadro = ref(0);
const gota = computed(() => (cuadro.value, { ...gotas[E.seguida] }));
const cuenta = computed(() => (cuadro.value, reparto(gotas)));

useReloj(dt => {
  if (!E.anda) return;
  const antes = gotas[E.seguida].e;
  mueve(gotas, dt, E);
  if (antes === 'nieve' && gotas[E.seguida].e === 'rio') E.deshielo = true;
  cuadro.value++;
});
function sigue(i) {
  E.seguida = i;
  E.deshielo = false;
}
function toca(x, y, w, h) {
  let mejor = -1,
    d = 30;
  gotas.forEach((g, i) => {
    const q = Math.hypot(g.x * w - x, g.y * h - y);
    if (q < d) {
      d = q;
      mejor = i;
    }
  });
  if (mejor >= 0) sigue(mejor);
}
function otra() {
  sigue(Math.floor(Math.random() * gotas.length));
}
</script>

<template>
  <Simulador
    titulo="El ciclo del agua"
    pestana="Tu gota"
    :misiones="MISIONES"
    :estado="() => ({ gota: gota.e, x: gota.x, sol: E.sol, viento: E.viento, aire: cuenta.aire, deshielo: E.deshielo })"
  >
    <template #titular
      ><Button label="Seguir a otra gota" icon="pi pi-refresh" severity="secondary" @click="otra"
    /></template>
    <Escena
      class="paisaje"
      :pinta="
        (ctx, w, h) => {
          cuadro;
          paisaje(ctx, w, h, gotas, E, E.seguida);
        }
      "
      alto="clamp(320px, calc(100vh - 300px), 580px)"
      etiqueta="Paisaje con mar, nubes y una montaña. La gota roja es la que sigues."
      @pulsa="toca"
    />
    <div class="mandos">
      <Button
        :icon="E.anda ? 'pi pi-pause' : 'pi pi-play'"
        :label="E.anda ? 'Pausa' : 'Seguir'"
        @click="E.anda = !E.anda"
      />
      <Deslizador
        v-model="E.sol"
        nombre="Sol"
        :valor="E.sol === 0 ? 'sin sol' : E.sol < 35 ? 'flojo' : E.sol < 70 ? 'normal' : 'fuerte'"
        :min="0"
        :max="100"
        :step="5"
      />
      <Deslizador
        v-model="E.viento"
        nombre="Viento"
        :valor="E.viento === 0 ? 'nada' : E.viento < 35 ? 'flojo' : E.viento < 70 ? 'normal' : 'fuerte'"
        :min="0"
        :max="100"
        :step="5"
      />
      <Deslizador v-model="E.temperatura" nombre="Temperatura" :valor="`${E.temperatura} °C`" :min="-15" :max="25" />
    </div>
    <template #principal>
      <div aria-live="polite" class="donde">
        <h2 class="lema">{{ ESTADOS[gota.e][0] }}</h2>
        <p>{{ ESTADOS[gota.e][1] }}</p>
      </div>
      <h2>¿Dónde está ahora el agua?</h2>
      <div v-for="(n, k) in NOMBRES" :key="k" class="barra">
        <span>{{ n }}</span><i><b :style="{ width: `${(cuenta[k] / gotas.length) * 100}%` }"></b></i
        ><span>{{ cuenta[k] }}</span>
      </div>
      <p class="nota">Gotas del dibujo, de {{ gotas.length }} en total. Toca cualquiera para seguirla.</p>
    </template>
    <template #mas>
      <h2>Siempre es la misma agua</h2>
      <p>El agua de la Tierra casi no aumenta ni disminuye: da vueltas. La que bebes hoy pudo beberla un dinosaurio.</p>
      <h2>¿Cuánto tarda?</h2>
      <p>
        Una gota pasa unos días en el aire, pero puede estar miles de años en el fondo del mar o en un glaciar. Aquí va
        todo muy deprisa, y hay mucha menos agua en el mar que en la realidad.
      </p>
    </template>
  </Simulador>
</template>

<style scoped>
.paisaje {
  cursor: pointer;
}
.donde {
  min-height: 9.5em;
}
.barra {
  display: grid;
  grid-template-columns: 7em 1fr 2em;
  gap: 10px;
  align-items: center;
  margin-bottom: 8px;
}
.barra i {
  height: 14px;
  background: var(--p-surface-100);
  border-radius: 4px;
  overflow: hidden;
}
.barra b {
  display: block;
  height: 100%;
  background: #2a78d6;
  border-radius: 0 4px 4px 0;
}
.barra span:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
</style>
