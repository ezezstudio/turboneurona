<script setup>
import { computed, onBeforeUnmount, reactive, watch } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita, useReloj } from '../../../motor/usos.js';
import { EJEMPLOS, frecuencia, mando, OIDOS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ v: mando(440), volumen: 50, suena: false, t: 0 });
const f = computed(() => frecuencia(E.v)),
  oye = o => E.volumen > 0 && f.value >= o.de && f.value <= o.a;
let audio, tono, gana;
/* Volumen con tope bajo, para no hacer daño a los oídos con auriculares */
function ajusta() {
  if (!audio) return;
  tono.frequency.setTargetAtTime(Math.min(f.value, 20000), audio.currentTime, 0.02);
  gana.gain.setTargetAtTime(E.suena && f.value <= 20000 ? (E.volumen / 100) ** 2 * 0.12 : 0, audio.currentTime, 0.03);
}
function pulsa() {
  E.suena = !E.suena;
  if (!audio) {
    audio = new AudioContext();
    tono = audio.createOscillator();
    gana = audio.createGain();
    gana.gain.value = 0;
    tono.connect(gana).connect(audio.destination);
    tono.start();
  }
  audio.resume().catch(() => {});
  ajusta();
}
watch(() => [f.value, E.volumen], ajusta);
onBeforeUnmount(() => audio?.close());
useReloj(dt => {
  E.t += dt;
});
/* No se dibuja a escala: de 1 a 45 ondas en pantalla, siempre más juntas cuanto más agudo */
const ondas = computed(() => 1 + 44 * (E.v / 100) ** 1.8),
  fase = computed(() => E.t * 5),
  alto = computed(() => E.volumen * 1.25);
const onda = computed(() => {
  let d = '';
  for (let i = 0; i <= 700; i++)
    d += `${i ? 'L' : 'M'}${230 + i} ${(160 - alto.value * Math.sin((i / 700) * ondas.value * 2 * Math.PI - fase.value)).toFixed(1)}`;
  return d;
});
/* Las partículas de aire van y vienen: se juntan y se separan */
const aire = computed(() =>
  Array.from({ length: 260 }, (_, i) => {
    const x0 = ((i * 0.618034) % 1) * 700,
      k = (ondas.value * 2 * Math.PI) / 700,
      a = Math.min(E.volumen * 0.3, 0.75 / k);
    return {
      i,
      x: limita(230 + x0 + a * Math.cos(x0 * k - fase.value), 226, 940),
      y: 338 + ((i * 0.7548777) % 1) * 100,
    };
  }),
);
</script>

<template>
  <Simulador titulo="El sonido" pestana="Quién lo oye" :misiones="MISIONES" :estado="() => ({ f, volumen: E.volumen })">
    <Tablero recorta :ancho="960" :alto="470" :etiqueta="`Onda de ${numero(f)} hercios`">
      <rect width="960" height="470" fill="#f1f5f9" /><g
        :transform="`translate(${E.volumen ? ((5 * E.volumen) / 100) * Math.sin(-fase) : 0} 0)`"
        ><path d="M60 120H105L170 62V258L105 200H60z" fill="#334155" /><path d="M170 62q26 98 0 196" fill="#64748b"
      /></g>
      <path d="M230 160H930" stroke="#94a3b8" stroke-width="2" /><path
        :d="onda"
        fill="none"
        stroke="#0369a1"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <rect x="226" y="326" width="714" height="124" fill="#fff" stroke="#cbd5e1" stroke-width="2" /><circle
        v-for="p in aire"
        :key="p.i"
        :cx="p.x"
        :cy="p.y"
        r="3.4"
        fill="#64748b"
      />
      <g font-size="19" font-weight="700" fill="#1e293b"
        ><text x="40" y="384">El aire, por</text><text x="40" y="410">dentro</text></g
      >
    </Tablero>
    <div class="mandos">
      <Deslizador v-model="E.v" nombre="Tono" :valor="`${numero(f)} Hz`" :min="0" :max="100" :step="0.5" /><Deslizador
        v-model="E.volumen"
        nombre="Volumen"
        :valor="`${E.volumen} %`"
        :min="0"
        :max="100"
        :step="5"
      />
    </div>
    <div class="mandos">
      <Button
        :label="E.suena ? 'Parar' : 'Escuchar'"
        :icon="E.suena ? 'pi pi-stop' : 'pi pi-volume-up'"
        @click="pulsa"
      /><Opciones
        :model-value="E.v"
        :opciones="EJEMPLOS.map(e => ({ id: mando(e.f), nombre: e.nombre }))"
        etiqueta="Ejemplos"
        @update:model-value="
          v => {
            E.v = v;
          }
        "
      />
    </div>
    <p v-if="E.suena && f > 20000" class="nota abajo">
      Este sonido es demasiado agudo para nuestros oídos, así que no se reproduce.
    </p>
    <p v-else-if="E.suena && f < 100" class="nota abajo">
      Los altavoces pequeños casi no pueden hacer sonidos tan graves.
    </p>
    <template #principal>
      <h2 class="lema">
        {{
          f < 20
            ? 'Infrasonido'
            : f < 250
              ? 'Sonido grave'
              : f <= 2000
                ? 'Ni grave ni agudo'
                : f <= 20000
                  ? 'Sonido agudo'
                  : 'Ultrasonido'
        }}
      </h2>
      <p>Vibra {{ numero(f) }} veces por segundo.</p>
      <Datos :filas="OIDOS.map(o => [o.nombre, oye(o) ? 'lo oye' : 'no lo oye'])" />
    </template>
    <template #mas
      ><h2>Cuida tus oídos</h2>
      <p>
        El volumen se mide en decibelios. Una conversación ronda los 60 y un concierto pasa de 100. Con auriculares, pon
        el volumen a la mitad y descansa de vez en cuando.
      </p>
      <p class="nota">
        La onda no está dibujada a escala. El trueno y la voz son mezclas de muchos tonos: aquí solo oyes uno.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.abajo {
  margin-top: 12px;
}
</style>
