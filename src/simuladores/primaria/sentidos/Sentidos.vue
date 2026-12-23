<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { useReloj } from '../../../motor/usos.js';
import { DESORDEN, SENTIDOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 'vista', orden: [], error: '', hechos: [], luz: 40, t: 0 });
const s = computed(() => SENTIDOS.find(q => q.id === E.id)),
  fin = computed(() => E.orden.length === 6);
const id = computed({
  get: () => E.id,
  set: v => {
    E.id = v;
    E.orden = [];
    E.error = '';
  },
});
useReloj(dt => {
  E.t += dt;
});
function toca(i) {
  if (i === E.orden.length) {
    E.orden.push(i);
    E.error = '';
    if (E.orden.length === 6 && !E.hechos.includes(E.id)) E.hechos.push(E.id);
  } else E.error = 'Falta algo antes de eso.';
}
/* El avance del camino mueve la señal: estímulo → órgano → nervio → cerebro */
const N = [
  [190, 200],
  [340, 200],
  [400, 200],
  [450, 200],
  [620, 200],
  [770, 180],
];
const senal = computed(() => {
  const n = E.orden.length;
  if (!n) return null;
  if (fin.value) {
    const f = ((E.t * 0.45) % 1) * 5,
      i = Math.min(4, Math.floor(f)),
      k = f - i;
    return [N[i][0] + (N[i + 1][0] - N[i][0]) * k, N[i][1] + (N[i + 1][1] - N[i][1]) * k];
  }
  return N[n - 1];
});
const pup = computed(() => 34 - E.luz * 0.24);
</script>

<template>
  <Simulador
    titulo="Los sentidos"
    pestana="El camino"
    :misiones="MISIONES"
    :estado="() => ({ sentido: E.id, hechos: [...E.hechos], luz: E.luz })"
  >
    <template #titular><Opciones v-model="id" :opciones="SENTIDOS" etiqueta="Sentido" /></template>
    <Tablero recorta :ancho="960" :alto="370" :etiqueta="`${s.que}, ${s.organo}, nervio y cerebro`">
      <rect width="960" height="370" fill="#f6f1f8" /><rect
        v-if="E.id === 'vista'"
        width="960"
        height="370"
        fill="#1e1b3a"
        :opacity="0.5 * (1 - E.luz / 100)"
      />
      <path
        d="M450 200Q560 260 640 200T740 200"
        fill="none"
        stroke="#ca8a04"
        stroke-width="12"
        stroke-linecap="round"
        :opacity="E.orden.length > 3 ? 1 : 0.3"
      />
      <g transform="translate(790 170)"
        ><path
          d="M-80 20C-110 -50 -40 -104 4 -80C60 -108 124 -56 104 6C100 58 44 76 22 52C-20 76 -70 62 -80 20z"
          :fill="fin ? '#f08fa6' : '#eebccb'"
          stroke="#9f4560"
          stroke-width="5" /><path
          d="M-50 -10q20 -30 44 -8t44 -10t44 14M-44 26q26 -20 46 0t50 -8M4 -78q-10 24 6 44"
          fill="none"
          stroke="#9f4560"
          stroke-width="4"
          stroke-linecap="round" /><path
          d="M10 58q4 40 -6 76"
          stroke="#eebccb"
          stroke-width="24"
          fill="none"
          stroke-linecap="round"
      /></g>
      <g transform="translate(110 200)">
        <g v-if="E.id === 'vista'"
          ><circle r="52" fill="#fff" stroke="#1e293b" stroke-width="5" /><path
            d="M0 -20L19 -6L12 16H-12L-19 -6zM0 -20V-50M19 -6L48 -16M12 16L30 42M-12 16L-30 42M-19 -6L-48 -16"
            fill="#1e293b"
            stroke="#1e293b"
            stroke-width="4"
        /></g>
        <g v-else-if="E.id === 'oido'"
          ><path
            d="M-46 30Q-40 14 -38 -8Q-36 -48 0 -50Q36 -48 38 -8Q40 14 46 30z"
            fill="#e0a917"
            stroke="#7a5606"
            stroke-width="4"
            :transform="`rotate(${6 * Math.sin(E.t * 14)})`" /><circle cy="38" r="10" fill="#7a5606" /><path
            v-for="i in 3"
            :key="i"
            :d="`M${60 + i * 20} ${-20 - i * 10}q${14 + i * 5} ${20 + i * 10} 0 ${40 + i * 20}`"
            fill="none"
            stroke="#0369a1"
            stroke-width="4"
            :opacity="0.4 + 0.6 * Math.max(0, Math.sin(E.t * 6 - i))"
        /></g>
        <g v-else-if="E.id === 'olfato'"
          ><path d="M0 0V110" stroke="#3f8a3c" stroke-width="7" /><ellipse
            v-for="k in 6"
            :key="k"
            cy="-28"
            rx="17"
            ry="25"
            fill="#c084d6"
            stroke="#7e3d99"
            stroke-width="3"
            :transform="`rotate(${k * 60})`" /><circle r="15" fill="#facc15" /><circle
            v-for="i in 9"
            :key="'p' + i"
            :cx="40 + ((E.t * 40 + i * 17) % 130)"
            :cy="10 * Math.sin(E.t * 2 + i) + (i % 3) * 14 - 14"
            r="4"
            fill="#a855c7"
        /></g>
        <g v-else-if="E.id === 'gusto'"
          ><circle r="54" fill="#fde047" stroke="#b58a05" stroke-width="7" /><circle r="42" fill="#fef6b4" /><path
            v-for="k in 8"
            :key="k"
            d="M0 0V-40"
            stroke="#e3bf16"
            stroke-width="4"
            :transform="`rotate(${k * 45})`"
        /></g>
        <g v-else
          ><path d="M-46 -30L10 -50L52 -24V34L-4 56L-46 32z" fill="#cdeafc" stroke="#5ba7d1" stroke-width="4" /><path
            d="M-46 -30L-4 -4L52 -24M-4 -4V56"
            fill="none"
            stroke="#5ba7d1"
            stroke-width="4" /></g
      ></g>
      <g transform="translate(380 200)">
        <g v-if="E.id === 'vista'"
          ><circle r="84" fill="#fff" stroke="#b58a8a" stroke-width="5" /><path
            d="M-62 -56Q-104 0 -62 56"
            fill="#d9f0fa"
            stroke="#6ba6c4"
            stroke-width="4" /><path :d="`M-58 -58V${-pup}M-58 58V${pup}`" stroke="#0f766e" stroke-width="13" /><ellipse
            cx="-40"
            rx="13"
            ry="33"
            fill="#bfe3f5"
            stroke="#4f94b8"
            stroke-width="3" /><path d="M58 -60Q104 0 58 60" fill="none" stroke="#dc2626" stroke-width="7" /><path
            :d="`M-180 0L-58 ${-pup * 0.6}L72 26M-180 0L-58 ${pup * 0.6}L72 26`"
            stroke="#eab308"
            stroke-width="3"
            fill="none"
        /></g>
        <g v-else-if="E.id === 'oido'"
          ><path
            d="M-84 -72Q-30 -110 -14 -50Q-14 -16 -40 0Q-34 50 -66 62Q-92 60 -84 -72z"
            fill="#efcbb0"
            stroke="#b27a55"
            stroke-width="4" /><rect
            x="-48"
            y="-14"
            width="72"
            height="26"
            fill="#f7ddc9"
            stroke="#b27a55"
            stroke-width="3" /><path
            :d="`M26 -24q${8 * Math.sin(E.t * 18)} 24 0 46`"
            stroke="#dc2626"
            stroke-width="7"
            fill="none" /><path d="M32 -4l14 -10l10 12l12 -4" stroke="#8a7440" stroke-width="7" fill="none" /><path
            d="M80 0m-14 0a14 14 0 1 1 14 14a22 22 0 1 1 -8 -40"
            stroke="#9f4560"
            stroke-width="8"
            fill="none"
        /></g>
        <g v-else-if="E.id === 'olfato'"
          ><path
            d="M30 -96Q-6 -40 -66 26Q-76 52 -36 56Q10 56 40 40L70 40V-96z"
            fill="#efcbb0"
            stroke="#b27a55"
            stroke-width="4" /><path
            d="M-48 46Q-10 10 20 -40Q34 -66 58 -70"
            fill="none"
            stroke="#fbeee4"
            stroke-width="22"
            stroke-linecap="round" /><path
            d="M22 -74q18 -12 44 -6"
            stroke="#ca8a04"
            stroke-width="9"
            fill="none"
            stroke-linecap="round"
        /></g>
        <g v-else-if="E.id === 'gusto'"
          ><path
            d="M70 -52Q-20 -72 -78 -20Q-94 8 -78 30Q-20 74 70 48z"
            fill="#ec8c97"
            stroke="#a63f4c"
            stroke-width="4" /><circle
            v-for="i in 20"
            :key="i"
            :cx="-62 + ((i * 41) % 118)"
            :cy="-28 + ((i * 23) % 56)"
            r="5"
            fill="#d3606d"
        /></g>
        <g v-else
          ><path
            d="M80 -44H-20Q-104 -44 -108 -4Q-104 34 -20 36H80z"
            fill="#efcbb0"
            stroke="#b27a55"
            stroke-width="4" /><path
            d="M-104 -14Q-92 -34 -62 -36Q-66 -10 -104 -14z"
            fill="#fbeee4"
            stroke="#b27a55"
            stroke-width="2.5" /><g stroke="#ca8a04" stroke-width="4" fill="none"
            ><path d="M-84 14Q-40 6 70 0M-64 24Q-30 10 0 4M-94 2Q-60 2 -30 4" /></g></g
      ></g>
      <circle v-if="senal" :cx="senal[0]" :cy="senal[1]" r="15" fill="#fde047" stroke="#0f172a" stroke-width="4" />
      <g
        font-size="20"
        font-weight="700"
        :fill="E.id === 'vista' && E.luz < 30 ? '#fff' : '#334155'"
        text-anchor="middle"
        ><text x="14" y="346" text-anchor="start">{{ s.que }}</text
        ><text x="380" y="346">{{ s.organo[0].toUpperCase() + s.organo.slice(1) }}</text
        ><text x="600" y="346">Nervio</text><text x="800" y="346">Cerebro</text></g
      >
    </Tablero>
    <div v-if="E.id === 'vista'" class="mandos">
      <Deslizador
        v-model="E.luz"
        nombre="Luz de la habitación"
        :valor="E.luz < 25 ? 'casi a oscuras' : E.luz < 70 ? 'normal' : 'muy fuerte'"
        :min="0"
        :max="100"
        :step="5"
      />
    </div>
    <div class="pasos">
      <Button
        v-for="i in DESORDEN"
        :key="E.id + i"
        :label="s.pasos[i]"
        :severity="E.orden.includes(i) ? 'success' : 'secondary'"
        :disabled="E.orden.includes(i)"
        @click="toca(i)"
      />
    </div>
    <div role="status" class="aviso">
      <Message v-if="fin" severity="success">{{ s.final }}. ¡Camino completo!</Message
      ><Message v-else-if="E.error" severity="warn">{{ E.error }}</Message>
      <p v-else class="nota">Toca los pasos en orden, del primero al último.</p>
    </div>
    <template #principal
      ><ol class="orden">
        <li v-for="i in 6" :key="i">{{ E.orden.length >= i ? s.pasos[i - 1] : '…' }}</li>
      </ol>
      <p v-if="fin" class="dato"><strong>¿Sabías que…?</strong> {{ s.dato }}</p>
      <p class="nota">Sentidos completos: {{ E.hechos.length }} de 5</p></template
    >
    <template #mas
      ><h2>Rápido como un rayo</h2>
      <p>Las señales viajan por los nervios a más de 100 metros por segundo las más rápidas.</p>
      <h2>Antes de pensar</h2>
      <p>
        Si tocas algo que quema, retiras la mano antes de notar el dolor. La orden sale de la médula, sin esperar al
        cerebro. Se llama acto reflejo.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.pasos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.orden {
  padding-left: 24px;
}
.orden li {
  padding: 6px 0;
}
.dato {
  margin: 14px 0;
}
</style>
