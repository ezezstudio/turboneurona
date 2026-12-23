<script setup>
import { computed, reactive } from 'vue';
import { useReloj } from '../../../motor/usos.js';
import { COMIDAS, PARADAS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ comida: 'manzana', k: 0, hecho: 0, x: 300, y: 92, t: 0, golpe: 0, probadas: [] });
const p = computed(() => PARADAS[E.k]),
  c = computed(() => COMIDAS.find(q => q.id === E.comida)),
  listo = computed(() => E.hecho >= p.value.veces);
const comida = computed({
  get: () => E.comida,
  set: v => {
    E.comida = v;
    otra();
  },
});
function otra() {
  E.k = E.hecho = 0;
  E.x = 300;
  E.y = 92;
}
function actua() {
  if (listo.value) {
    if (E.k < 5) {
      E.k++;
      E.hecho = 0;
      if (E.k === 5 && !E.probadas.includes(E.comida)) E.probadas.push(E.comida);
    }
  } else {
    E.hecho++;
    E.golpe = 1;
  }
}
useReloj(dt => {
  E.t += dt;
  E.golpe = Math.max(0, E.golpe - dt * 3);
  const f = Math.min(1, dt * 3);
  E.x += (p.value.x - E.x) * f;
  E.y += (p.value.y - E.y) * f;
});
/* El bocado se parte cada vez en trozos más pequeños */
const trozos = computed(() => {
  const total = E.k * 6 + E.hecho * (E.k === 0 ? 1 : 0),
    n = E.k === 0 ? 1 + E.hecho * 2 : 14,
    r = E.k === 0 ? 20 / Math.sqrt(n) : E.k < 2 ? 5.5 : E.k === 2 ? 5 - E.hecho * 0.3 : 3.4;
  const quedan = E.k === 3 ? 16 - E.hecho * 2 : E.k > 3 ? 6 * c.value.deja : n,
    ab = E.k === 0 ? 15 : E.k === 2 ? 34 : E.k === 3 ? 44 : 14;
  return Array.from({ length: quedan }, (_, i) => ({
    i,
    r,
    x: n === 1 ? 0 : ab * Math.cos(i * 2.4 + E.golpe * 2) * Math.sqrt((i + 1) / quedan),
    y: n === 1 ? 0 : ab * (E.k === 1 ? 1.1 : 0.7) * Math.sin(i * 2.4 + E.golpe * 2) * Math.sqrt((i + 1) / quedan),
    total,
  }));
});
const nutre = computed(() =>
  E.k === 3 && E.hecho
    ? Array.from({ length: E.hecho * 3 }, (_, i) => {
        const f = (E.t * 0.35 + i * 0.23) % 1;
        return { i, x: 322 + (i % 2 ? 1 : -1) * (30 + f * 150), y: 440 + ((i * 23) % 60) - f * 130, o: 1 - f };
      })
    : [],
);
const on = id => p.value.id === id;
</script>

<template>
  <Simulador
    titulo="El viaje de un bocado"
    pestana="El viaje"
    :misiones="MISIONES"
    :estado="() => ({ k: E.k, hecho: E.hecho, probadas: E.probadas.length })"
  >
    <template #titular><Opciones v-model="comida" :opciones="COMIDAS" etiqueta="Qué comes" /></template>
    <div class="viaje">
      <Tablero recorta :ancho="640" :alto="620" etiqueta="Aparato digestivo">
        <path
          d="M250 40Q250 0 310 2Q372 6 366 70Q366 120 344 140L352 168Q470 176 486 250L496 620H140L150 250Q168 176 284 168L288 144Q262 140 264 122L240 108Q256 84 250 40z"
          fill="#f6dcc8"
          stroke="#d9ae90"
          stroke-width="3"
        />
        <path
          d="M262 92Q300 78 330 96Q322 116 300 116Q280 116 262 92z"
          :fill="on('boca') ? '#ef8f86' : '#e2a79a'"
          stroke="#a8483e"
          stroke-width="3"
        /><path
          d="M266 90l8 8l7 -9l7 8l8 -9l8 8"
          fill="none"
          stroke="#fff"
          stroke-width="5"
          :transform="`translate(0 ${E.golpe * 8})`"
        />
        <path d="M326 104Q334 180 328 268" fill="none" stroke="#a8483e" stroke-width="30" /><path
          d="M326 104Q334 180 328 268"
          fill="none"
          :stroke="on('esofago') ? '#ef8f86' : '#e2a79a'"
          stroke-width="23"
        />
        <path d="M150 268Q250 226 326 262Q330 300 250 312Q170 320 150 268z" fill="#8f4a3c" /><text
          x="222"
          y="284"
          text-anchor="middle"
          font-size="17"
          fill="#fff"
          font-weight="700"
          >Hígado</text
        >
        <g :transform="`translate(372 318) scale(${1 + E.golpe * (on('estomago') ? 0.06 : 0)}) translate(-372 -318)`"
          ><path
            d="M314 262Q352 262 352 276Q392 226 428 268Q452 330 404 368Q352 396 322 372Q312 356 330 350Q356 352 352 316Q340 280 314 278z"
            :fill="on('estomago') ? '#ef8f86' : '#e2a79a'"
            stroke="#a8483e"
            stroke-width="4"
        /></g>
        <path
          d="M212 520V404Q214 388 236 390H398Q424 390 424 414V506Q424 530 396 530Q330 526 322 548V590"
          fill="none"
          stroke="#7c3a31"
          stroke-width="40"
          stroke-linejoin="round"
          stroke-linecap="round"
        /><path
          d="M212 520V404Q214 388 236 390H398Q424 390 424 414V506Q424 530 396 530Q330 526 322 548V590"
          fill="none"
          :stroke="on('grueso') || on('fin') ? '#d98a5f' : '#c08c78'"
          stroke-width="32"
          stroke-linejoin="round"
          stroke-linecap="round"
        />
        <path
          d="M256 424H378Q396 440 376 454H264Q244 468 264 482H376Q394 496 372 508H250"
          fill="none"
          stroke="#a8483e"
          stroke-width="25"
          stroke-linecap="round"
          stroke-linejoin="round"
        /><path
          d="M256 424H378Q396 440 376 454H264Q244 468 264 482H376Q394 496 372 508H250"
          fill="none"
          :stroke="on('delgado') ? '#f3a79b' : '#e8bcae'"
          stroke-width="18"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <g v-if="on('delgado')" fill="none" stroke="#dc2626" stroke-width="4" opacity=".7"
          ><path d="M300 440Q200 380 176 300M344 440Q450 380 466 300" /></g
        ><circle
          v-for="n in nutre"
          :key="n.i"
          :cx="n.x"
          :cy="n.y"
          r="6"
          fill="#facc15"
          stroke="#a16207"
          stroke-width="1.5"
          :opacity="n.o"
        />
        <g :transform="`translate(${E.x} ${E.y})`"
          ><circle
            v-for="t in trozos"
            :key="t.i"
            :cx="t.x"
            :cy="t.y"
            :r="t.r"
            :fill="E.k > 3 ? '#7a4b2a' : c.color"
            stroke="rgba(0,0,0,.35)"
            stroke-width="1"
        /></g>
        <g v-for="q in PARADAS" :key="q.id"
          ><g v-if="on(q.id)"
            ><path
              :d="`M${q.x + (E.k === 0 ? 40 : 60)} ${q.y}H512`"
              stroke="#0369a1"
              stroke-width="3"
              stroke-dasharray="6 5"
            /><text x="518" :y="q.y + 6" font-size="18" font-weight="700" fill="#0369a1">{{
              q.id === 'delgado'
                ? 'Int. delgado'
                : q.id === 'grueso'
                  ? 'Int. grueso'
                  : q.id === 'fin'
                    ? 'Salida'
                    : q.nombre
            }}</text></g
          ></g
        >
      </Tablero>
      <div class="ahora">
        <p class="nota">Parada {{ E.k + 1 }} de 6</p>
        <h2 class="lema">{{ p.nombre }}</h2>
        <p>{{ p.texto }}</p>
        <div v-if="p.accion" class="puntos" :aria-label="`${E.hecho} de ${p.veces}`">
          <span v-for="i in p.veces" :key="i" :class="{ si: i <= E.hecho }"></span>
        </div>
        <Button
          v-if="p.accion"
          :label="listo ? 'Seguir el viaje' : p.accion"
          :icon="listo ? 'pi pi-arrow-right' : undefined"
          @click="actua"
        /><Button v-else label="Otro bocado" icon="pi pi-refresh" @click="otra" />
      </div>
    </div>
    <template #principal
      ><Datos
        :filas="[
          ['Alimento', c.nombre],
          ['Tiempo en esta parada', p.tiempo || 'ha terminado'],
        ]"
      />
      <h2 class="da">Lo que aporta</h2>
      <p>{{ E.k > 3 || (E.k === 3 && E.hecho) ? c.da : 'Aún no ha llegado al intestino delgado.' }}</p>
      <p v-if="E.k > 3 && E.comida === 'manzana'">
        La fibra no se digiere: limpia el intestino y ayuda a que todo avance.
      </p></template
    >
    <template #mas
      ><h2>Los ayudantes</h2>
      <p>
        El hígado y el páncreas no tocan la comida, pero fabrican jugos que se vierten en el intestino delgado para
        deshacer grasas y proteínas.
      </p>
      <h2>Billones de inquilinos</h2>
      <p>En el intestino grueso viven bacterias buenas que terminan de aprovechar la fibra.</p>
      <p class="nota">Los tiempos cambian mucho según la persona y la comida.</p></template
    >
  </Simulador>
</template>

<style scoped>
.viaje {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(220px, 1fr);
  gap: 28px;
  align-items: center;
}
.ahora {
  display: grid;
  gap: 12px;
  justify-items: start;
}
.puntos {
  display: flex;
  gap: 8px;
}
.puntos span {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #c2554a;
}
.puntos .si {
  background: #c2554a;
}
.da {
  margin-top: 18px;
}
@media (max-width: 640px) {
  .viaje {
    grid-template-columns: 1fr;
  }
}
</style>
