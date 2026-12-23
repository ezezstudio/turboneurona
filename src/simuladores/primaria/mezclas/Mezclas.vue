<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { aplica, COSAS, METODOS, MEZCLAS } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({ id: 'arena', hay: ['arena', 'agua'], sacado: [], aviso: null, hechas: [], pasos: [] });
const mezcla = computed(() => MEZCLAS.find(m => m.id === E.id)),
  lista = computed(() => E.hay.length === 1);
function elige(id) {
  const m = MEZCLAS.find(q => q.id === id);
  Object.assign(E, { id, hay: [...m.lleva], sacado: [], aviso: null, pasos: [] });
}
function usa(m) {
  const r = aplica(m.id, E.hay);
  if (r.no) {
    E.aviso = { tipo: 'warn', texto: r.no };
    return;
  }
  if (r.pon) E.hay = [...E.hay, r.pon];
  if (r.saca) {
    E.hay = E.hay.filter(c => c !== r.saca);
    E.sacado = [...E.sacado, { c: r.saca, vapor: m.id === 'evaporar' }];
  }
  E.pasos = [...E.pasos, m.nombre];
  E.aviso = { tipo: 'success', texto: r.dice + (E.hay.length === 1 ? ' ¡Ya está separada!' : '') };
  if (E.hay.length === 1 && !E.hechas.includes(E.id)) E.hechas.push(E.id);
}
/* Vaso de 300 × 280. Los líquidos se apilan; los granos caen al fondo. */
const capas = computed(() => {
  let y = 280;
  return ['agua', 'aceite']
    .filter(c => E.hay.includes(c))
    .map(c => {
      const h = c === 'agua' ? 160 : 60;
      y -= h;
      return { c, y, h };
    });
});
const granos = computed(() => {
  const s = E.hay.filter(
    c => ['arena', 'sal', 'hierro', 'piedras'].includes(c) && !(c === 'sal' && E.hay.includes('agua')),
  );
  if (!s.length) return [];
  const l = [];
  for (let i = 0; i < 230; i++) {
    const c = s[(i * 7 + Math.floor(i / 23)) % s.length],
      x = 9 + (i % 23) * 12.6 + ((i * 5) % 7),
      y = 274 - Math.floor(i / 23) * 9 - ((i * 3) % 5);
    if (c !== 'piedras') l.push({ i, c, x, y, r: 5 });
    else if (i % 4 === 1) l.push({ i, c, x: Math.min(284, Math.max(16, x)), y: Math.min(266, y), r: 13 });
  }
  return l.sort((a, b) => a.r - b.r);
});
</script>

<template>
  <Simulador
    titulo="Mezclas y separación"
    pestana="La mezcla"
    :misiones="MISIONES"
    :estado="() => ({ hechas: E.hechas.slice() })"
  >
    <Opciones
      :model-value="E.id"
      :opciones="MEZCLAS.map(m => ({ id: m.id, nombre: m.nombre, hecho: E.hechas.includes(m.id) }))"
      etiqueta="Mezcla"
      @update:model-value="elige"
    />
    <Tablero
      recorta
      :ancho="960"
      :alto="400"
      :etiqueta="`En el vaso hay ${E.hay.map(c => COSAS[c].nombre).join(', ')}`"
    >
      <rect width="960" height="400" fill="#eaf0f6" /><rect y="350" width="960" height="50" fill="#cbb894" />
      <g transform="translate(70 70)"
        ><rect width="300" height="280" fill="#f8fafc" /><rect
          v-for="q in capas"
          :key="q.c"
          :y="q.y"
          width="300"
          :height="q.h"
          :fill="COSAS[q.c].color" /><circle
          v-for="g in granos"
          :key="g.i"
          :cx="g.x"
          :cy="g.y"
          :r="g.r"
          :fill="COSAS[g.c].color"
          stroke="#64748b"
          stroke-width=".8" /><path
          d="M0 -30V280H300V-30"
          fill="none"
          stroke="#475569"
          stroke-width="7"
          stroke-linejoin="round"
      /></g>
      <text
        v-if="E.hay.includes('sal') && E.hay.includes('agua')"
        x="220"
        y="230"
        text-anchor="middle"
        font-size="20"
        font-weight="700"
        fill="#0f3d5c"
        >sal disuelta</text
      >
      <text x="450" y="60" font-size="21" font-weight="700" fill="#1e293b">Lo que ya has separado</text
      ><text v-if="!E.sacado.length" x="450" y="100" font-size="19" fill="#475569">Todavía nada.</text>
      <g v-for="(q, i) in E.sacado" :key="i" :transform="`translate(${450 + i * 165} 240)`"
        ><g v-if="q.vapor" fill="none" stroke="#5aa6cf" stroke-width="7" stroke-linecap="round"
          ><path v-for="k in 3" :key="k" :d="`M${k * 34} 100q-16 -20 0 -40t0 -40`" /></g
        ><template v-else
          ><path d="M0 0V110H135V0" fill="#f8fafc" /><rect
            y="50"
            width="135"
            height="60"
            :fill="COSAS[q.c].color" /><path
            d="M0 0V110H135V0"
            fill="none"
            stroke="#475569"
            stroke-width="6"
            stroke-linejoin="round" /></template
        ><text x="67" y="-16" text-anchor="middle" font-size="18" font-weight="700" fill="#1e293b">{{
          q.vapor ? 'vapor' : q.c
        }}</text></g
      >
    </Tablero>
    <div class="fila abajo" role="group" aria-label="Método">
      <Button
        v-for="m in METODOS"
        :key="m.id"
        :label="m.nombre"
        severity="secondary"
        :disabled="lista"
        @click="usa(m)"
      /><Button
        v-if="E.pasos.length"
        label="Empezar de nuevo"
        icon="pi pi-undo"
        severity="secondary"
        @click="elige(E.id)"
      />
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.aviso" :severity="E.aviso.tipo">{{ E.aviso.texto }}</Message>
    </div>
    <template #principal>
      <h2 class="lema">{{ mezcla.nombre }}</h2>
      <p>
        <strong>{{ mezcla.tipo }}.</strong>
        {{
          mezcla.tipo === 'Homogénea'
            ? 'No se distingue lo que lleva: parece una sola cosa.'
            : 'Se distingue a simple vista lo que lleva.'
        }}
      </p>
      <h2 class="otro">Tus pasos</h2>
      <p v-if="!E.pasos.length" class="nota">Elige un método.</p>
      <ol v-else>
        <li v-for="(p, i) in E.pasos" :key="i">{{ p }}</li>
      </ol>
      <Datos :filas="[['Mezclas separadas', `${E.hechas.length} de ${MEZCLAS.length}`]]" />
    </template>
    <template #mas
      ><h2>Los métodos</h2>
      <p>
        Filtrar: un papel deja pasar el líquido y retiene el sólido. Decantar: dejar reposar y sacar el líquido de
        abajo. Evaporar: calentar para que el agua se vaya. Cribar: usar un colador con agujeros de un tamaño elegido.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.abajo {
  margin: 14px 0;
}
ol {
  margin: 0;
  padding-left: 22px;
}
</style>
