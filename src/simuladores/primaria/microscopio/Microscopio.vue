<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { MISIONES } from './misiones.js';

const M = {
  cebolla: {
    nombre: 'Piel de cebolla',
    de: 'planta',
    foco: 62,
    porque: 'Tienen pared y forman filas, como ladrillos. No son verdes porque la cebolla crece sin luz.',
  },
  hoja: { nombre: 'Hoja', de: 'planta', foco: 34, porque: 'Tienen pared y cloroplastos verdes.' },
  boca: { nombre: 'Interior de la mejilla', de: 'animal', foco: 71, porque: 'No tienen pared: su forma es irregular.' },
  sangre: {
    nombre: 'Sangre',
    de: 'animal',
    foco: 45,
    porque: 'Los glóbulos rojos son células animales muy especiales: no tienen núcleo. El blanco, sí.',
  },
};
const AUMENTOS = [40, 100, 400].map(id => ({ id, nombre: `×${id}` }));
const PARTES = {
  nucleo: ['Núcleo', 'Guarda las instrucciones de la célula.'],
  citoplasma: ['Citoplasma', 'El líquido espeso que rellena la célula.'],
  membrana: ['Membrana', 'La envoltura fina que deja entrar y salir sustancias.'],
  pared: ['Pared', 'Una capa dura que da forma a la célula vegetal.'],
  cloroplasto: ['Cloroplastos', 'Aquí la planta fabrica su alimento con la luz.'],
  vacuola: ['Vacuola', 'Un gran depósito de agua.'],
  rojo: ['Glóbulo rojo', 'Lleva el oxígeno. No tiene núcleo.'],
};
const E = reactive({ id: 'cebolla', aumento: 40, foco: 20, x: 0, y: 0, parte: null, visto: [], ok: [] });
const m = computed(() => M[E.id]),
  ideal = computed(() => m.value.foco + (E.aumento === 100 ? 9 : E.aumento === 400 ? -13 : 0));
const borroso = computed(() => Math.max(0, Math.abs(E.foco - ideal.value) - 1) * (E.aumento === 400 ? 0.9 : 0.5)),
  nitido = computed(() => borroso.value < 1);
const escala = computed(() => ({ 40: 0.32, 100: 0.8, 400: 3.2 })[E.aumento]);
const azar = n => (((Math.sin(n * 127.1) * 43758.5453) % 1) + 1) % 1;
/* Células alrededor del centro, solo las que caben en el campo */
const celulas = computed(() => {
  const [w, h] = { cebolla: [150, 62], hoja: [92, 92], boca: [128, 112], sangre: [54, 54] }[E.id],
    R = 250 / escala.value,
    l = [],
    cx = -E.x,
    cy = -E.y;
  for (let j = Math.floor((cy - R) / h) - 1; j <= Math.ceil((cy + R) / h); j++)
    for (let i = Math.floor((cx - R) / w) - 1; i <= Math.ceil((cx + R) / w); i++) {
      const s = i * 37 + j * 101,
        x = i * w + (j % 2 ? w / 2 : 0),
        y = j * h;
      if (Math.hypot(x + w / 2 - cx, y + h / 2 - cy) > R + w) continue;
      l.push({
        k: `${i},${j}`,
        x,
        y,
        w,
        h,
        a: azar(s),
        b: azar(s + 5),
        blanco: (E.id === 'sangre' && azar(s + 9) < 0.03) || (i === 1 && j === 1),
      });
    }
  return l;
});
function limpia() {
  E.parte = null;
}
function cambia(id) {
  E.id = id;
  E.x = E.y = 0;
  limpia();
}
const aum = computed({
  get: () => E.aumento,
  set: v => {
    E.aumento = v;
    limpia();
  },
});
function mira(p) {
  if (E.aumento !== 400 || !nitido.value) return;
  E.parte = p;
  if (!E.visto.includes(p)) E.visto.push(p);
}
let ult = null;
function baja(ev) {
  ult = [ev.clientX, ev.clientY];
}
function mueve(ev) {
  if (!ult) return;
  const f = 500 / ev.currentTarget.getBoundingClientRect().width / escala.value;
  E.x += (ev.clientX - ult[0]) * f;
  E.y += (ev.clientY - ult[1]) * f;
  ult = [ev.clientX, ev.clientY];
}
const manos = (dx, dy) => {
  E.x -= (dx * 60) / escala.value;
  E.y -= (dy * 60) / escala.value;
};
</script>

<template>
  <Simulador
    titulo="Microscopio y células"
    pestana="La muestra"
    :misiones="MISIONES"
    :estado="() => ({ nitido, aumento: E.aumento, visto: [...E.visto], aciertos: E.ok.length })"
  >
    <template #titular><Opciones v-model="aum" :opciones="AUMENTOS" etiqueta="Aumentos" /></template>
    <Opciones
      :model-value="E.id"
      :opciones="Object.entries(M).map(([id, q]) => ({ id, nombre: q.nombre }))"
      etiqueta="Muestra"
      @update:model-value="cambia"
    />
    <div class="ocular">
      <svg
        viewBox="0 0 500 500"
        role="img"
        aria-label="Lo que se ve por el microscopio"
        @pointerdown="baja"
        @pointermove="mueve"
        @pointerup="ult = null"
        @pointerleave="ult = null"
      >
        <defs>
          <clipPath id="campo"><circle cx="250" cy="250" r="240" /></clipPath>
        </defs>
        <g clip-path="url(#campo)">
          <rect
            width="500"
            height="500"
            :fill="E.id === 'sangre' ? '#fbf3ea' : E.id === 'boca' ? '#eef3fb' : '#f6f8ea'"
          />
          <g :style="{ filter: borroso ? `blur(${borroso.toFixed(1)}px)` : undefined }">
            <g :transform="`translate(250 250) scale(${escala}) translate(${E.x} ${E.y})`">
              <g v-for="c in celulas" :key="c.k" :transform="`translate(${c.x} ${c.y})`">
                <template v-if="m.de === 'planta'">
                  <rect
                    :width="c.w"
                    :height="c.h"
                    :rx="E.id === 'hoja' ? 10 : 5"
                    :fill="E.id === 'hoja' ? '#cfe6ac' : '#efe6f2'"
                    :stroke="E.id === 'hoja' ? '#5f8a3a' : '#9a7fa8'"
                    stroke-width="5"
                    @click="mira('pared')"
                  />
                  <rect
                    x="5"
                    y="5"
                    :width="c.w - 10"
                    :height="c.h - 10"
                    rx="6"
                    :fill="E.id === 'hoja' ? '#def0c4' : '#f7f0f8'"
                    :stroke="E.id === 'hoja' ? '#89b35c' : '#c3aece'"
                    stroke-width="1.6"
                    @click="mira('citoplasma')"
                  />
                  <rect
                    :x="c.w * 0.28"
                    :y="c.h * 0.24"
                    :width="c.w * 0.5"
                    :height="c.h * 0.5"
                    rx="13"
                    fill="#d5ecf5"
                    stroke="#9cc8da"
                    stroke-width="1"
                    @click="mira('vacuola')"
                  />
                  <circle :cx="15 + 3 * c.a" :cy="16 + c.b * (c.h - 32)" r="8" fill="#7c4fa3" @click="mira('nucleo')" />
                  <g
                    v-if="E.id === 'hoja'"
                    fill="#3f9142"
                    stroke="#2a6b2e"
                    stroke-width=".8"
                    @click="mira('cloroplasto')"
                  >
                    <ellipse
                      v-for="[u, v] in [
                        [0.4, 0.13],
                        [0.62, 0.13],
                        [0.82, 0.16],
                        [0.88, 0.4],
                        [0.88, 0.62],
                        [0.7, 0.86],
                        [0.48, 0.87],
                        [0.28, 0.87],
                      ]"
                      :key="u + v"
                      :cx="c.w * u"
                      :cy="c.h * v"
                      rx="7"
                      ry="4.5"
                    />
                  </g>
                </template>
                <template v-else-if="E.id === 'boca'">
                  <path
                    :d="`M${8 + 10 * c.a} ${36}Q${30} ${4 + 10 * c.b} ${66} ${8}T${116 - 8 * c.b} ${40}T${98} ${88 + 8 * c.a}T${40} ${98}T${8 + 10 * c.a} ${36}z`"
                    fill="#c3d6f2"
                    stroke="#6f8fc4"
                    stroke-width="2.2"
                    @click="mira('citoplasma')"
                  />
                  <path
                    :d="`M${8 + 10 * c.a} ${36}Q${30} ${4 + 10 * c.b} ${66} ${8}T${116 - 8 * c.b} ${40}T${98} ${88 + 8 * c.a}T${40} ${98}T${8 + 10 * c.a} ${36}z`"
                    fill="none"
                    stroke="transparent"
                    stroke-width="9"
                    pointer-events="stroke"
                    @click="mira('membrana')"
                  />
                  <circle :cx="56 + 12 * c.a" :cy="48 + 10 * c.b" r="9.5" fill="#3b4f94" @click="mira('nucleo')" />
                </template>
                <template v-else>
                  <g v-if="c.blanco">
                    <circle
                      cx="26"
                      cy="26"
                      r="24"
                      fill="#e8e2f3"
                      stroke="#9c8bc0"
                      stroke-width="1.5"
                      @click="mira('citoplasma')"
                    />
                    <path
                      d="M16 18a9 9 0 0 1 16 -2a9 9 0 0 1 4 14a9 9 0 0 1 -16 6a9 9 0 0 1 -4 -18z"
                      fill="#6b4fa3"
                      @click="mira('nucleo')"
                    />
                  </g>
                  <g v-else @click="mira('rojo')">
                    <circle
                      :cx="22 + 8 * c.a"
                      :cy="22 + 8 * c.b"
                      r="19"
                      fill="#e0564f"
                      stroke="#b83a35"
                      stroke-width="1.5"
                    />
                    <circle :cx="22 + 8 * c.a" :cy="22 + 8 * c.b" r="8" fill="#eb8a80" />
                  </g>
                </template>
              </g>
            </g>
          </g>
        </g>
        <circle cx="250" cy="250" r="243" fill="none" stroke="#0f172a" stroke-width="12" />
      </svg>
    </div>
    <div class="mandos">
      <Deslizador v-model="E.foco" nombre="Enfoque" :valor="nitido ? 'nítido' : 'borroso'" :min="0" :max="100" />
      <div class="flechas">
        <Button
          v-for="[i, x, y, n] in [
            ['left', -1, 0, 'izquierda'],
            ['up', 0, -1, 'arriba'],
            ['down', 0, 1, 'abajo'],
            ['right', 1, 0, 'derecha'],
          ]"
          :key="i"
          :icon="`pi pi-arrow-${i}`"
          severity="secondary"
          :aria-label="`Mover a la ${n}`"
          @click="manos(x, y)"
        />
      </div>
    </div>
    <template #principal>
      <h2 class="lema">{{ m.nombre }}</h2>
      <div role="status">
        <Message v-if="E.parte" severity="info"
          ><strong>{{ PARTES[E.parte][0] }}.</strong> {{ PARTES[E.parte][1] }}</Message
        >
        <p v-else>
          {{
            !nitido
              ? 'Está borroso. Mueve el enfoque.'
              : E.aumento === 400
                ? 'Toca las partes de una célula para saber qué son.'
                : 'Se ven muchas células juntas. Amplía para mirar dentro.'
          }}
        </p>
      </div>
      <Respuesta
        class="quiz"
        pregunta="¿De quién son estas células?"
        :opciones="[
          { id: 'animal', nombre: 'De un animal' },
          { id: 'planta', nombre: 'De una planta' },
        ]"
        :correcta="m.de"
        :clave="E.id"
        :explica="m.porque"
        falla="Fíjate en si tienen una pared gruesa."
        @acierto="E.ok.includes(E.id) || E.ok.push(E.id)"
      />
    </template>
    <template #mas
      ><h2>Todos estamos hechos de células</h2>
      <p>Algunos seres vivos tienen una sola, como las bacterias. Tú tienes billones.</p>
      <h2>En qué se parecen</h2>
      <p>
        Casi todas tienen membrana, citoplasma y núcleo. Las de las plantas tienen además pared, cloroplastos y una
        vacuola grande.
      </p>
      <p class="nota">Son dibujos. De verdad son casi transparentes, y se tiñen para verlas mejor.</p></template
    >
  </Simulador>
</template>

<style scoped>
.ocular {
  display: flex;
  justify-content: center;
}
.ocular svg {
  width: min(100%, 52vh);
  touch-action: pan-y;
  cursor: move;
}
.flechas {
  display: flex;
  gap: 6px;
}
.quiz {
  margin-top: 20px;
}
</style>
