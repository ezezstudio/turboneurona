<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { COLS, EDIFICIOS, FILAS, mide, pega } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ util: 'foro', p: {}, agua: false, dice: 'Elige un edificio y toca una parcela.' });
const LISTA = [...EDIFICIOS.map(({ id, nombre }) => ({ id, nombre })), { id: 'quitar', nombre: 'Quitar' }];
const edif = id => EDIFICIOS.find(e => e.id === id),
  X = c => 124 + c * 96 + (c > 3 ? 32 : 0),
  Y = f => 44 + f * 92 + (f > 2 ? 32 : 0);
const parcelas = Array.from({ length: COLS * FILAS }, (_, i) => {
    const c = i % COLS,
      f = Math.floor(i / COLS);
    return { c, f, id: `${c}-${f}`, x: X(c), y: Y(f) };
  }),
  r = computed(() => mide(E.p, E.agua));
function toca(q) {
  if (E.util === 'quitar') {
    delete E.p[q.id];
    E.dice = 'Parcela libre.';
    return;
  }
  if (E.p[q.id]) {
    const e = edif(E.p[q.id]);
    E.dice = `${e.nombre}. ${e.dice}`;
    return;
  }
  const no = pega(E.util, q.c, q.f, E.p);
  if (no) {
    E.dice = no;
    return;
  }
  E.p[q.id] = E.util;
  const e = edif(E.util);
  E.dice = `${e.nombre}. ${e.dice}${E.util === 'termas' && !E.agua ? ' Pero todavía no llega agua.' : ''}`;
}
function acueducto() {
  E.agua = !E.agua;
  E.dice = E.agua
    ? 'El acueducto trae agua limpia del manantial de la montaña.'
    : 'Sin acueducto solo hay agua de pozo, para unas 200 personas.';
}
const falta = computed(() => {
  const { gente, agua, comida, foro } = r.value;
  return !foro
    ? ['Falta el centro', 'Una ciudad romana se organizaba alrededor del foro.']
    : !gente
      ? ['No vive nadie', 'Construye casas.']
      : agua < gente
        ? [
            'Falta agua',
            E.agua ? 'Hay demasiada gente para un solo acueducto.' : 'Solo hay pozos. Construye el acueducto.',
          ]
        : comida < gente
          ? ['Falta comida', 'Cada mercado abastece a 600 personas.']
          : !r.value.ocio
            ? ['Se aburren', 'Tienen agua y comida. ¿Y para divertirse?']
            : ['La ciudad funciona', 'Hay agua, comida y diversión para todos.'];
});
</script>

<template>
  <Simulador
    titulo="Construye una ciudad romana"
    pestana="La ciudad"
    :misiones="MISIONES"
    :estado="() => ({ ...r, traida: E.agua })"
  >
    <Opciones v-model="E.util" :opciones="LISTA" etiqueta="Edificio" />
    <Tablero recorta :ancho="960" :alto="660" etiqueta="Plano de la ciudad">
      <rect width="960" height="660" fill="#b7c99a" /><path
        d="M0 0H84L58 70L88 128L40 190L0 210z"
        fill="#8f9b82"
      /><path d="M14 40L38 8L62 40z" fill="#f8fafc" /><circle
        cx="34"
        cy="92"
        r="11"
        fill="#38bdf8"
        stroke="#0369a1"
        stroke-width="2"
      />
      <rect
        x="108"
        y="28"
        width="832"
        height="616"
        fill="#e7dcc2"
        stroke="#8a6a3c"
        stroke-width="12"
        stroke-dasharray="26 7"
      />
      <path d="M508 24V648M104 336H944" stroke="#cbb98f" stroke-width="30" /><path
        d="M508 24V648M104 336H944"
        stroke="#a8946a"
        stroke-width="2"
        stroke-dasharray="12 10"
      />
      <g v-if="E.agua"
        ><path d="M34 92V336H508" fill="none" stroke="#8a6a3c" stroke-width="17" /><path
          d="M34 92V336H508"
          fill="none"
          stroke="#38bdf8"
          stroke-width="8" /><path
          d="M34 120V336H508"
          fill="none"
          stroke="#6b5638"
          stroke-width="17"
          stroke-dasharray="2 20" /><circle cx="508" cy="336" r="12" fill="#38bdf8" stroke="#0369a1" stroke-width="3"
      /></g>
      <g
        v-for="q in parcelas"
        :key="q.id"
        role="button"
        tabindex="0"
        class="parcela"
        :aria-label="`Fila ${q.f + 1}, columna ${q.c + 1}: ${E.p[q.id] ? edif(E.p[q.id]).nombre : 'libre'}`"
        @click="toca(q)"
        @keydown.enter="toca(q)"
        ><rect :x="q.x" :y="q.y" width="88" height="84" :fill="E.p[q.id] ? '#ddceaa' : '#d3dcb4'" stroke="#a8946a" /><g
          v-if="E.p[q.id]"
          :transform="`translate(${q.x + 4},${q.y + 2})`"
          v-html="edif(E.p[q.id]).d.replace('AGUA', E.agua ? '#38bdf8' : '#cbb98f')"
      /></g>
    </Tablero>
    <p class="dice" role="status">{{ E.dice }}</p>
    <div class="mandos">
      <Button
        :label="E.agua ? 'Quitar el acueducto' : 'Construir el acueducto'"
        :severity="E.agua ? 'secondary' : undefined"
        @click="acueducto"
      /><Button
        label="Vaciar la ciudad"
        icon="pi pi-trash"
        severity="secondary"
        @click="Object.assign(E, { p: {}, agua: false, dice: 'Elige un edificio y toca una parcela.' })"
      />
    </div>
    <template #principal
      ><h2 class="lema">{{ falta[0] }}</h2>
      <p>{{ falta[1] }}</p>
      <Datos
        :filas="[
          ['Habitantes', numero(r.gente)],
          ['Agua para', numero(r.agua)],
          ['Comida para', numero(r.comida)],
          ['Sitios para divertirse', `${r.ocio} de 3`],
        ]"
    /></template>
    <template #mas
      ><p class="nota">
        Es un plano muy simplificado. Las cantidades de gente, agua y comida son inventadas para el juego.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.parcela {
  cursor: pointer;
}
.parcela:hover > rect {
  filter: brightness(1.06);
}
</style>
