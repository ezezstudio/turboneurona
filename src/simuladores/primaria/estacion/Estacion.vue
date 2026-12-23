<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { MISIONES } from './misiones.js';

const RUMBOS = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'].map((nombre, i) => ({
  id: i,
  nombre,
}));
const DIAS = [
  /* tend: cambio del barómetro desde ayer */
  { temp: 18, lluvia: 0, viento: 5, fuerza: 1, presion: 1008, tend: -9, manana: 'lluvia', cielo: 0.4 },
  { temp: 9, lluvia: 14, viento: 7, fuerza: 2, presion: 1010, tend: 8, manana: 'sol', cielo: 0.8 },
  { temp: 31, lluvia: 0, viento: 4, fuerza: 0, presion: 1024, tend: 0, manana: 'sol', cielo: 0 },
  { temp: 1, lluvia: 6, viento: 0, fuerza: 2, presion: 1004, tend: -7, manana: 'nieve', cielo: 0.9 },
  { temp: 23, lluvia: 2, viento: 2, fuerza: 1, presion: 1018, tend: 5, manana: 'sol', cielo: 0.3 },
  { temp: 14, lluvia: 22, viento: 6, fuerza: 2, presion: 998, tend: -5, manana: 'lluvia', cielo: 1 },
];
const PRON = [
  { id: 'sol', nombre: 'Hará buen tiempo' },
  { id: 'lluvia', nombre: 'Lloverá' },
  { id: 'nieve', nombre: 'Nevará' },
];
const E = reactive({
  k: 0,
  temp: 10,
  lluvia: 10,
  viento: null,
  visto: false,
  bien: {},
  aciertos: 0,
  partes: 0,
  hoy: false,
});
const d = computed(() => DIAS[E.k]);
const tend = computed(() => (d.value.tend < 0 ? 'baja' : d.value.tend > 0 ? 'sube' : 'no cambia'));
function comprueba() {
  E.visto = true;
  E.bien = { temp: E.temp === d.value.temp, lluvia: E.lluvia === d.value.lluvia, viento: E.viento === d.value.viento };
}
const completo = computed(() => E.bien.temp && E.bien.lluvia && E.bien.viento);
const fallos = computed(() =>
  [!E.bien.temp && 'el termómetro', !E.bien.lluvia && 'el pluviómetro', !E.bien.viento && 'la veleta'].filter(Boolean),
);
function otro() {
  Object.assign(E, {
    k: (E.k + 1) % DIAS.length,
    temp: 10,
    lluvia: 10,
    viento: null,
    visto: false,
    bien: {},
    hoy: false,
  });
}
function acierta() {
  E.aciertos++;
  if (!E.hoy) {
    E.hoy = true;
    E.partes++;
  }
}
const porque = computed(
  () =>
    ({
      sol: d.value.tend
        ? 'El barómetro sube: el tiempo mejora.'
        : 'El barómetro está alto y no cambia: seguirá el buen tiempo.',
      lluvia: 'El barómetro baja: se acerca una borrasca.',
      nieve: 'El barómetro baja y hace mucho frío: la lluvia caerá en forma de nieve.',
    })[d.value.manana],
);
const yT = t => 330 - t * 6.4,
  yL = v => 380 - v * 9;
</script>

<template>
  <Simulador
    titulo="Estación meteorológica"
    pestana="El parte"
    :misiones="MISIONES"
    :estado="() => ({ bien: { ...E.bien }, aciertos: E.aciertos, partes: E.partes })"
  >
    <template #titular><Button label="Otro día" icon="pi pi-refresh" severity="secondary" @click="otro" /></template>
    <Tablero :ancho="960" :alto="470" etiqueta="Termómetro, pluviómetro, veleta y barómetro">
      <rect width="960" height="470" :fill="d.cielo > 0.6 ? '#c4ced8' : '#c5e4f6'" /><rect
        y="425"
        width="960"
        height="45"
        fill="#6ba368"
      />
      <g fill="#fff" :opacity="d.cielo"
        ><path
          v-for="[x, y] in [
            [140, 40],
            [430, 28],
            [700, 44],
          ]"
          :key="x"
          :d="`M${x} ${y}a22 22 0 0 1 42 -8a28 28 0 0 1 50 6a18 18 0 0 1 2 34h-92a17 17 0 0 1 -2 -32z`"
          fill="#eef2f6"
      /></g>
      <!-- termómetro -->
      <rect x="72" y="52" width="36" height="320" rx="18" fill="#fff" stroke="#475569" stroke-width="4" /><circle
        cx="90"
        cy="384"
        r="30"
        fill="#dc2626"
        stroke="#475569"
        stroke-width="4"
      /><rect x="82" :y="yT(d.temp)" width="16" :height="370 - yT(d.temp)" fill="#dc2626" />
      <g v-for="i in 46" :key="i"
        ><path
          :d="`M112 ${yT(i - 6)}h${(i - 6) % 10 === 0 ? 22 : (i - 6) % 5 === 0 ? 15 : 8}`"
          stroke="#1e293b"
          :stroke-width="(i - 6) % 5 === 0 ? 2.4 : 1.2"
        /><text v-if="(i - 6) % 10 === 0" x="140" :y="yT(i - 6) + 7" font-size="19" font-weight="700" fill="#1e293b">{{
          i - 6
        }}</text></g
      >
      <text x="100" y="452" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">Termómetro</text>
      <!-- pluviómetro -->
      <path d="M250 96H390L372 132H268z" fill="#94a3b8" stroke="#475569" stroke-width="3" /><rect
        x="272"
        y="132"
        width="96"
        height="250"
        fill="#fff"
        opacity=".75"
      /><rect x="272" :y="yL(d.lluvia)" width="96" :height="380 - yL(d.lluvia)" fill="#3b82f6" /><path
        d="M272 132V382H368V132"
        fill="none"
        stroke="#475569"
        stroke-width="4"
      />
      <g v-for="i in 13" :key="i"
        ><path
          :d="`M372 ${yL((i - 1) * 2)}h${(i - 1) % 5 === 0 ? 20 : 10}`"
          stroke="#1e293b"
          :stroke-width="(i - 1) % 5 === 0 ? 2.6 : 1.4"
        /><text
          v-if="(i - 1) % 5 === 0"
          x="397"
          :y="yL((i - 1) * 2) + 7"
          font-size="19"
          font-weight="700"
          fill="#1e293b"
          >{{ (i - 1) * 2 }}</text
        ></g
      >
      <text x="325" y="452" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">Pluviómetro</text>
      <!-- veleta, vista desde arriba -->
      <circle cx="560" cy="240" r="98" fill="#fff" stroke="#475569" stroke-width="4" /><g
        font-size="24"
        font-weight="700"
        fill="#1e293b"
        text-anchor="middle"
        ><text x="560" y="172">N</text><text x="560" y="326">S</text><text x="640" y="249">E</text
        ><text x="481" y="249">O</text></g
      >
      <path
        v-for="i in 8"
        :key="i"
        d="M560 143v10"
        :transform="`rotate(${i * 45} 560 240)`"
        stroke="#475569"
        stroke-width="3"
      />
      <g :transform="`rotate(${d.viento * 45} 560 240)`"
        ><path d="M560 300V196" stroke="#b91c1c" stroke-width="8" /><path
          d="M560 180L544 212H576z"
          fill="#b91c1c" /><path d="M560 272L546 306H574z" fill="#b91c1c" /></g
      ><circle cx="560" cy="240" r="8" fill="#475569" />
      <path d="M560 340V425" stroke="#475569" stroke-width="9" /><text
        x="560"
        y="452"
        text-anchor="middle"
        font-size="19"
        font-weight="700"
        fill="#fff"
        >Veleta</text
      >
      <!-- barómetro -->
      <circle cx="810" cy="240" r="110" fill="#fff" stroke="#7c4a12" stroke-width="12" /><g
        v-for="p in [980, 990, 1000, 1010, 1020, 1030, 1040]"
        :key="p"
        ><path
          d="M810 146v14"
          :transform="`rotate(${(p - 1010) * 4} 810 240)`"
          stroke="#1e293b"
          stroke-width="3"
        /><text
          :x="810 + 63 * Math.sin(((p - 1010) * 4 * Math.PI) / 180)"
          :y="245 - 63 * Math.cos(((p - 1010) * 4 * Math.PI) / 180)"
          text-anchor="middle"
          font-size="13"
          fill="#1e293b"
          >{{ p }}</text
        ></g
      >
      <path
        d="M810 246L810 162"
        :transform="`rotate(${(d.presion - d.tend - 1010) * 4} 810 240)`"
        stroke="#cbd5e1"
        stroke-width="5"
      /><path
        d="M810 250L810 158"
        :transform="`rotate(${(d.presion - 1010) * 4} 810 240)`"
        stroke="#1e293b"
        stroke-width="5"
      /><circle cx="810" cy="240" r="8" fill="#1e293b" />
      <text x="810" y="308" text-anchor="middle" font-size="17" font-weight="700" fill="#7c4a12">{{ tend }}</text><text
        x="810"
        y="452"
        text-anchor="middle"
        font-size="19"
        font-weight="700"
        fill="#fff"
        >Barómetro</text
      >
    </Tablero>
    <p class="nota">En el barómetro, la aguja gris marca la presión de ayer y la negra, la de hoy.</p>
    <div class="parte">
      <Paso v-model="E.temp" nombre="Temperatura (°C)" :min="-5" :max="40" /><Paso
        v-model="E.lluvia"
        nombre="Lluvia (mm)"
        :min="0"
        :max="24"
        :salto="2"
      />
      <div class="viento">
        <span>El viento viene del</span
        ><Opciones v-model="E.viento" :opciones="RUMBOS" etiqueta="De dónde viene el viento" />
      </div>
      <Button label="Comprobar el parte" icon="pi pi-check" @click="comprueba" />
      <div role="status">
        <Message v-if="E.visto" :severity="completo ? 'success' : 'warn'">{{
          completo ? 'Todo bien leído. Ahora haz tu pronóstico.' : `Vuelve a mirar ${fallos.join(' y ')}.`
        }}</Message>
      </div>
    </div>
    <template #principal>
      <Datos
        :filas="[
          ['Temperatura', E.bien.temp ? `${d.temp} °C` : '¿?'],
          ['Lluvia', E.bien.lluvia ? `${d.lluvia} mm` : '¿?'],
          ['Viento', E.bien.viento ? `del ${RUMBOS[d.viento].nombre}` : '¿?'],
          ['Presión', `${d.presion} hPa, ${tend}`],
        ]"
      />
      <Respuesta
        v-if="completo"
        class="pron"
        pregunta="¿Qué tiempo hará mañana?"
        :opciones="PRON"
        :correcta="d.manana"
        :clave="E.k"
        :explica="porque"
        falla="Fíjate en el barómetro y en la temperatura."
        @acierto="acierta"
      />
      <p v-else class="pron">Lee los aparatos y completa el parte para poder hacer el pronóstico.</p>
    </template>
    <template #mas>
      <h2>La presión</h2>
      <p>
        El aire pesa. Cuando la presión baja, suele acercarse una borrasca, con nubes y lluvia. Cuando sube, llega un
        anticiclón y mejora el tiempo.
      </p>
      <h2>No siempre se acierta</h2>
      <p>Esta regla funciona muchas veces, pero no todas. Por eso los pronósticos hablan de probabilidades.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.parte {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 26px;
  align-items: center;
  margin-top: 16px;
}
.viento {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}
.pron {
  margin-top: 20px;
}
</style>
