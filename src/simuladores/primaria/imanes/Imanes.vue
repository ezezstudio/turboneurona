<script setup>
import { computed, reactive, watch } from 'vue';
import { limita, useReloj } from '../../../motor/usos.js';
import { COSAS, clips as cuantos } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'dos', nombre: 'Dos imanes' },
  { id: 'atrae', nombre: 'Qué atrae' },
  { id: 'electro', nombre: 'Electroimán' },
];
const E = reactive({
  modo: 'dos',
  x: 690,
  giraA: false,
  giraB: false,
  mano: false,
  vistas: [],
  ultima: null,
  pilas: 1,
  vueltas: 10,
  nucleo: 'hierro',
  corriente: false,
  solto: false,
});
/* Imán A fijo: de 130 a 370. Imán B: de x - 120 a x + 120 */
const hueco = computed(() => E.x - 120 - 370),
  repelen = computed(() => E.giraA !== E.giraB),
  pegados = computed(() => !repelen.value && hueco.value <= 1);
const fuerza = computed(() => limita(130 * (60 / (60 + hueco.value)) ** 2, 0, 130));
const lineas = computed(() => {
  const h = hueco.value,
    a = 370,
    b = E.x - 120;
  return [16, 36, 58]
    .map(s =>
      repelen.value
        ? `M${a} ${200 - s}Q${a + h * 0.42} ${200 - s} ${a + h * 0.42} ${200 - s - 80}M${b} ${200 - s}Q${b - h * 0.42} ${200 - s} ${b - h * 0.42} ${200 - s - 80}M${a} ${200 + s}Q${a + h * 0.42} ${200 + s} ${a + h * 0.42} ${280 + s}M${b} ${200 + s}Q${b - h * 0.42} ${200 + s} ${b - h * 0.42} ${280 + s}`
        : `M${a} ${200 - s}Q${a + h / 2} ${200 - s * 1.7} ${b} ${200 - s}M${a} ${200 + s}Q${a + h / 2} ${200 + s * 1.7} ${b} ${200 + s}`,
    )
    .join('');
});
useReloj(dt => {
  if (E.modo !== 'dos' || E.mano) return;
  const h = hueco.value;
  if (!repelen.value && h > 0 && h < 130) E.x = Math.max(490, E.x - dt * (80 + 500 * (1 - h / 130)));
  if (repelen.value && h < 150) E.x = Math.min(640, E.x + dt * (60 + 500 * (1 - h / 150)));
});
const toca = (x, y) => (Math.abs(x - E.x) < 120 && Math.abs(y - 200) < 60 ? 0 : null);
function mueve(_, x) {
  E.mano = true;
  E.x = limita(x, repelen.value ? 520 : 490, 830);
}
const clips = computed(() => cuantos(E));
watch(clips, (n, antes) => {
  if (n) E.solto = false;
  else if (antes && !E.corriente) E.solto = true;
});
function pasa(q) {
  E.ultima = q;
  if (!E.vistas.includes(q.id)) E.vistas.push(q.id);
}
const lado = (g, i) => ((i === 0) !== g ? { l: 'N', c: '#d62839' } : { l: 'S', c: '#2563a8' });
</script>

<template>
  <Simulador
    titulo="Imanes y electroimanes"
    pestana="Qué pasa"
    :misiones="MISIONES"
    :estado="
      () => ({
        modo: E.modo,
        pegados,
        repelen,
        cerca: hueco < 60,
        atraidos: COSAS.filter(q => q.atrae && E.vistas.includes(q.id)).length,
        clips,
        solto: E.solto,
      })
    "
  >
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Experimento" /></template>
    <template v-if="E.modo === 'dos'">
      <Tablero
        recorta
        :ancho="960"
        :alto="400"
        etiqueta="Dos imanes. El de la derecha se arrastra."
        :toca="toca"
        :mueve="mueve"
        @suelta="E.mano = false"
      >
        <rect width="960" height="400" fill="#f1f5f9" /><path
          :d="lineas"
          fill="none"
          stroke="#64748b"
          stroke-width="3"
          :opacity="limita(1.2 - hueco / 340, 0.15, 1)"
        />
        <g
          v-for="(im, k) in [
            [250, E.giraA],
            [E.x, E.giraB],
          ]"
          :key="k"
          :transform="`translate(${im[0]} 200)`"
          ><g v-for="i in [0, 1]" :key="i"
            ><rect :x="i ? 0 : -120" y="-52" width="120" height="104" :fill="lado(im[1], i).c" /><text
              :x="i ? 60 : -60"
              y="18"
              text-anchor="middle"
              font-size="50"
              font-weight="700"
              fill="#fff"
              >{{ lado(im[1], i).l }}</text
            ></g
          ></g
        >
        <g
          v-if="!pegados && fuerza > 6"
          stroke="#0f172a"
          stroke-width="7"
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          ><g
            v-for="s in [-1, 1]"
            :key="s"
            :transform="`translate(${s < 0 ? 250 : E.x} 330) scale(${repelen ? s : -s} 1)`"
            ><path :d="`M0 0H${24 + fuerza}m-14 -12l14 12l-14 12`" /></g
        ></g>
        <text x="480" y="48" text-anchor="middle" font-size="26" font-weight="700" fill="#1e293b">{{
          pegados ? 'Pegados' : fuerza < 12 ? 'Están lejos: casi no se notan' : repelen ? 'Se repelen' : 'Se atraen'
        }}</text>
      </Tablero>
      <div class="mandos">
        <Button
          label="Girar el de la izquierda"
          icon="pi pi-refresh"
          severity="secondary"
          @click="E.giraA = !E.giraA"
        /><Button
          label="Girar el de la derecha"
          icon="pi pi-refresh"
          severity="secondary"
          @click="E.giraB = !E.giraB"
        />
      </div>
      <p class="nota abajo">Arrastra el imán de la derecha.</p>
    </template>
    <template v-else-if="E.modo === 'atrae'">
      <Tablero
        recorta
        :ancho="960"
        :alto="340"
        :etiqueta="
          E.ultima ? `${E.ultima.nombre}: ${E.ultima.atrae ? 'el imán lo atrae' : 'el imán no lo atrae'}` : 'Un imán'
        "
      >
        <rect width="960" height="340" fill="#f1f5f9" /><rect y="296" width="960" height="44" fill="#c8b08a" />
        <path d="M390 40Q390 -10 480 -10T570 40V92H530V44Q530 30 480 30T430 44V92H390z" fill="#d62839" /><path
          d="M390 92h40v32h-40zM530 92h40v32h-40z"
          fill="#dbe2ea"
          stroke="#64748b"
          stroke-width="2"
        />
        <g v-if="E.ultima" class="cosa" :style="{ transform: `translate(480px, ${E.ultima.atrae ? 150 : 270}px)` }"
          ><rect x="-130" y="-26" width="260" height="52" rx="6" fill="#fff" stroke="#334155" stroke-width="3" /><text
            y="8"
            text-anchor="middle"
            font-size="23"
            font-weight="700"
            fill="#1e293b"
            >{{ E.ultima.nombre }}</text
          ></g
        >
      </Tablero>
      <div class="mandos">
        <Button
          v-for="q in COSAS"
          :key="q.id"
          :label="q.nombre"
          :icon="E.vistas.includes(q.id) ? (q.atrae ? 'pi pi-check' : 'pi pi-times') : undefined"
          severity="secondary"
          @click="pasa(q)"
        />
      </div>
    </template>
    <template v-else>
      <Tablero recorta :ancho="960" :alto="420" :etiqueta="`Electroimán que sostiene ${clips} clips`">
        <rect width="960" height="420" fill="#f1f5f9" /><rect y="390" width="960" height="30" fill="#c8b08a" />
        <path
          d="M640 82H790V330H430M640 238H700V290H250V330H290"
          fill="none"
          stroke="#c8743a"
          stroke-width="7"
          stroke-linejoin="round"
        />
        <g v-if="E.nucleo === 'hierro'"
          ><rect x="574" y="56" width="52" height="200" fill="#8b98a9" stroke="#475569" stroke-width="3" /><rect
            x="562"
            y="46"
            width="76"
            height="16"
            fill="#8b98a9"
            stroke="#475569"
            stroke-width="3" /></g
        ><rect v-else x="574" y="50" width="52" height="206" fill="#d9b382" stroke="#8a6234" stroke-width="3" />
        <path
          v-for="i in E.vueltas"
          :key="i"
          :d="`M566 ${70 + ((i - 1) * 172) / Math.max(1, E.vueltas - 1)}q34 14 68 0`"
          fill="none"
          stroke="#c8743a"
          :stroke-width="Math.min(7, 150 / E.vueltas)"
        />
        <g v-for="i in E.pilas" :key="'p' + i" :transform="`translate(${290 + (i - 1) * 46} 310)`"
          ><rect width="40" height="40" fill="#d97706" /><rect width="12" height="40" fill="#111827" /></g
        ><path :d="`M${290 + E.pilas * 46 - 6} 330H430`" stroke="#c8743a" stroke-width="7" />
        <g transform="translate(790 170)"
          ><rect x="-9" y="0" width="18" height="60" fill="#f1f5f9" /><path
            :d="E.corriente ? 'M0 0V60' : 'M0 0L42 50'"
            stroke="#334155"
            stroke-width="8"
            stroke-linecap="round" /><circle r="8" fill="#334155" /><circle cy="60" r="8" fill="#334155"
        /></g>
        <g
          v-for="i in 24"
          :key="'c' + i"
          class="cosa"
          :style="{
            transform:
              i <= clips
                ? `translate(${600 + (((i - 1) % 6) - 2.5) * 17}px, ${272 + Math.floor((i - 1) / 6) * 25}px)`
                : `translate(${505 + ((i * 37) % 24) * 8.5}px, ${372 + (i % 3) * 5}px) rotate(${80 + i * 23}deg)`,
          }"
          ><path d="M-5 -9V8a5 5 0 0 0 10 0V-8a4 4 0 0 0 -7 0V6" fill="none" stroke="#475569" stroke-width="2.4"
        /></g>
        <g font-size="20" font-weight="700" fill="#1e293b"
          ><text x="290" y="384">{{ E.pilas === 1 ? '1 pila' : `${E.pilas} pilas` }}</text
          ><text x="546" y="150" text-anchor="end">{{ E.vueltas }} vueltas</text
          ><text x="770" y="208" text-anchor="end">Interruptor</text></g
        >
      </Tablero>
      <div class="mandos">
        <Button
          :label="E.corriente ? 'Cortar la corriente' : 'Conectar la corriente'"
          icon="pi pi-power-off"
          @click="E.corriente = !E.corriente"
        /><Opciones
          v-model="E.nucleo"
          :opciones="[
            { id: 'hierro', nombre: 'Hierro dentro' },
            { id: 'madera', nombre: 'Madera dentro' },
          ]"
          etiqueta="Qué hay dentro"
        /><Deslizador
          v-model="E.vueltas"
          nombre="Vueltas de cable"
          :valor="E.vueltas"
          :min="5"
          :max="40"
          :step="5"
        /><Deslizador v-model="E.pilas" nombre="Pilas" :valor="E.pilas" :min="1" :max="3" :step="1" />
      </div>
    </template>
    <template #principal>
      <template v-if="E.modo === 'dos'"
        ><h2 class="lema">{{ pegados ? 'Se han pegado' : repelen ? 'Se repelen' : 'Se atraen' }}</h2>
        <p>
          Se miran un polo {{ E.giraA ? 'norte' : 'sur' }} y un polo {{ E.giraB ? 'sur' : 'norte' }}.
          {{ repelen ? 'Son iguales y se empujan.' : 'Son distintos y tiran el uno del otro.' }}
        </p>
        <p class="nota sep">Cuanto más cerca están, más fuerza hacen.</p></template
      >
      <template v-else-if="E.modo === 'atrae'"
        ><template v-if="E.ultima"
          ><h2 class="lema">{{ E.ultima.atrae ? 'Lo atrae' : 'No lo atrae' }}</h2>
          <p>{{ E.ultima.porque }}</p></template
        >
        <p v-else>Elige un objeto para acercárselo al imán.</p></template
      >
      <template v-else
        ><p>Clips que sostiene</p>
        <p class="cifra">{{ clips }}</p>
        <p>
          {{
            !E.corriente
              ? 'Sin corriente no es un imán.'
              : E.nucleo === 'hierro'
                ? 'La corriente convierte el hierro en un imán.'
                : 'Con madera dentro, la fuerza es muy pequeña.'
          }}
        </p></template
      >
    </template>
    <template #mas
      ><h2>La Tierra es un imán</h2>
      <p>
        La aguja de una brújula es un imán pequeño. Se orienta hacia el norte porque la Tierra también se comporta como
        un imán enorme.
      </p>
      <h2>Si lo partes</h2>
      <p>
        Si cortas un imán por la mitad, no separas el norte del sur. Tendrás dos imanes, cada uno con sus dos polos.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.cosa {
  transition: transform 0.5s ease-in;
}
.abajo,
.sep {
  margin-top: 12px;
}
@media (prefers-reduced-motion: reduce) {
  .cosa {
    transition: none;
  }
}
</style>
