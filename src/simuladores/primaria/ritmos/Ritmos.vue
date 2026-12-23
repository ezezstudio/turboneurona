<script setup>
import { computed, onBeforeUnmount, reactive, watch } from 'vue';
import Message from 'primevue/message';
import { numero } from '../../../motor/lienzo.js';
import { plural } from '../../../motor/usos.js';
import { bateria, COMPASES, dura, figura, FIGURAS, PISTAS } from './modelo.js';
import { MISIONES } from './misiones.js';

const VISTAS = [
  { id: 'figuras', nombre: 'Figuras' },
  { id: 'bateria', nombre: 'Batería' },
];
const E = reactive({
  vista: 'figuras',
  tiempos: 4,
  c: [['blanca', 'negra'], []],
  bat: Object.fromEntries(PISTAS.map(p => [p.id, Array(8).fill(false)])),
  bpm: 90,
  suena: false,
  ahora: -1,
  aviso: '',
});
const largo = computed(() => (E.vista === 'figuras' ? E.tiempos * 2 : E.tiempos)),
  W = 430,
  X = i => 70 + i * (W + 20),
  cols = computed(() => E.tiempos * 2);
const notas = computed(() =>
  E.c.map((c, i) => {
    let t = 0;
    return c.map((id, k) => {
      const f = figura(id),
        n = { ...f, dur: f.t, k, i, t, x: X(i) + 22 + (t / E.tiempos) * (W - 14) };
      t += f.t;
      return n;
    });
  }),
);
function mete(f) {
  const i = E.c.findIndex(c => dura(c) < E.tiempos),
    libre = i < 0 ? 0 : E.tiempos - dura(E.c[i]);
  E.aviso = '';
  if (i < 0) E.aviso = 'Los dos compases están llenos.';
  else if (f.t > libre)
    E.aviso = `No cabe: ${f.nombre.toLowerCase()} dura ${plural2(f.t)} y en el compás ${i + 1} ${libre === 1 ? 'queda' : 'quedan'} ${plural2(libre)}.`;
  else E.c[i].push(f.id);
}
const plural2 = t =>
  t === 0.5
    ? 'medio tiempo'
    : t === 0.25
      ? 'un cuarto de tiempo'
      : t % 1
        ? `${numero(t, 2)} tiempos`
        : plural(t, 'tiempo', 'tiempos');
watch(
  () => E.tiempos,
  n => {
    calla();
    E.aviso = '';
    E.c = E.c.map(c => {
      const l = [];
      for (const f of c)
        if (dura(l) + figura(f).t <= n) l.push(f);
        else break;
      return l;
    });
  },
);
watch(() => E.vista, calla);
let b, hora, cero, paso;
/* Se programa cada cuarto de tiempo un poco antes de que suene */
function agenda() {
  const q = 60 / E.bpm / 4;
  while (cero < b.a.currentTime + 0.12) {
    const total = largo.value * 4,
      p = paso % total,
      t = Math.max(cero, b.a.currentTime);
    if (E.vista === 'figuras') {
      if (p % 4 === 0) b.toca.pulso(t, p % (E.tiempos * 4) === 0);
      const n = notas.value.flat().find(x => (x.i * E.tiempos + x.t) * 4 === p);
      if (n && !n.calla) b.toca.palma(t, n.dur * 4 * q * 0.9);
    } else if (p % 2 === 0) for (const s of PISTAS) if (E.bat[s.id][p / 2]) b.toca[s.id](t);
    const ms = Math.max(0, (t - b.a.currentTime) * 1000);
    setTimeout(() => {
      if (E.suena) E.ahora = p / 4;
    }, ms);
    cero += q;
    paso++;
  }
}
function calla() {
  clearInterval(hora);
  E.suena = false;
  E.ahora = -1;
}
function suena() {
  if (E.suena) return calla();
  b ??= bateria();
  b.a.resume().catch(() => {});
  E.suena = true;
  paso = 0;
  cero = b.a.currentTime + 0.08;
  hora = setInterval(agenda, 30);
}
onBeforeUnmount(() => {
  calla();
  b?.a.close();
});
const queda = computed(() => E.c.map(c => E.tiempos - dura(c)));
</script>

<template>
  <Simulador
    titulo="Caja de ritmos"
    pestana="El compás"
    :misiones="MISIONES"
    :estado="
      () => ({
        vista: E.vista,
        tiempos: E.tiempos,
        c: E.c.map(c => [...c]),
        dura: E.c.map(dura),
        bat: Object.fromEntries(PISTAS.map(p => [p.id, E.bat[p.id].slice(0, cols).map(Number).join('')])),
        bpm: E.bpm,
        suena: E.suena,
      })
    "
  >
    <template #titular><Opciones v-model="E.vista" :opciones="VISTAS" etiqueta="Vista" /></template>
    <div class="fila">
      <strong>Compás</strong><Opciones v-model="E.tiempos" :opciones="COMPASES" etiqueta="Compás" />
    </div>
    <template v-if="E.vista === 'figuras'">
      <Tablero
        recorta
        :ancho="970"
        :alto="230"
        :etiqueta="
          E.c.map((c, i) => `Compás ${i + 1}: ${c.map(f => figura(f).nombre).join(', ') || 'vacío'}`).join('. ')
        "
      >
        <rect width="970" height="230" fill="#fdf2f8" /><text
          x="34"
          y="118"
          text-anchor="middle"
          font-size="42"
          font-weight="700"
          fill="#1e293b"
          >{{ E.tiempos }}</text
        ><text x="34" y="174" text-anchor="middle" font-size="42" font-weight="700" fill="#1e293b">4</text>
        <g v-for="i in [0, 1]" :key="i"
          ><rect v-if="Math.abs(queda[i]) < 0.001" :x="X(i)" y="50" :width="W" height="130" fill="#dcfce7" /><path
            :d="`M${X(i)} 130H${X(i) + W}M${X(i) + W} 50V180M${X(i)} 50V180`"
            stroke="#475569"
            stroke-width="3"
          /><g v-for="t in E.tiempos" :key="t"
            ><path
              :d="`M${X(i) + 22 + ((t - 1) / E.tiempos) * (W - 14)} 184v10`"
              stroke="#94a3b8"
              stroke-width="3"
            /><text
              :x="X(i) + 22 + ((t - 1) / E.tiempos) * (W - 14)"
              y="216"
              text-anchor="middle"
              font-size="18"
              fill="#64748b"
              >{{ t }}</text
            ></g
          ></g
        >
        <path
          v-if="E.ahora >= 0"
          :d="`M${X(E.ahora >= E.tiempos ? 1 : 0) + 22 + ((E.ahora % E.tiempos) / E.tiempos) * (W - 14)} 44V186`"
          stroke="#0369a1"
          stroke-width="4"
        />
        <g
          v-for="n in notas.flat()"
          :key="`${n.i}-${n.k}`"
          :transform="`translate(${n.x},130)`"
          :style="{
            color: E.ahora >= n.i * E.tiempos + n.t && E.ahora < n.i * E.tiempos + n.t + n.dur ? '#0369a1' : '#831843',
          }"
          v-html="n.d"
        />
      </Tablero>
      <div class="figuras">
        <button v-for="f in FIGURAS" :key="f.id" type="button" @click="mete(f)">
          <svg viewBox="-34 -66 68 84" aria-hidden="true" v-html="f.d" /><span>{{ f.nombre }}</span>
        </button>
      </div>
      <div class="mandos">
        <Button
          v-for="i in [0, 1]"
          :key="i"
          :label="`Vaciar compás ${i + 1}`"
          icon="pi pi-trash"
          severity="secondary"
          @click="
            E.c[i] = [];
            E.aviso = '';
          "
        />
      </div>
    </template>
    <div v-else class="bateria" :style="{ '--n': cols }">
      <span></span><span v-for="k in cols" :key="k" class="num">{{ k % 2 ? (k + 1) / 2 : 'y' }}</span
      ><template v-for="p in PISTAS" :key="p.id"
        ><strong>{{ p.nombre }}</strong
        ><button
          v-for="k in cols"
          :key="k"
          type="button"
          :class="{ si: E.bat[p.id][k - 1], ya: E.ahora >= 0 && Math.floor(E.ahora * 2) === k - 1 }"
          :style="{ '--c': p.color }"
          :aria-pressed="E.bat[p.id][k - 1]"
          :aria-label="`${p.nombre}, columna ${k}`"
          @click="E.bat[p.id][k - 1] = !E.bat[p.id][k - 1]"
        ></button
      ></template>
    </div>
    <div class="mandos">
      <Button
        :label="E.suena ? 'Parar' : 'Escuchar'"
        :icon="E.suena ? 'pi pi-stop' : 'pi pi-volume-up'"
        @click="suena"
      /><Deslizador
        v-model="E.bpm"
        nombre="Velocidad"
        :valor="`${E.bpm} pulsos por minuto`"
        :min="50"
        :max="180"
        :step="5"
      />
    </div>
    <div role="status" class="aviso">
      <Message v-if="E.aviso" severity="warn">{{ E.aviso }}</Message>
    </div>
    <template #principal>
      <template v-if="E.vista === 'figuras'"
        ><h2 class="lema">En {{ E.tiempos }}/4 caben {{ E.tiempos }} negras</h2>
        <Datos
          :filas="
            queda.map((q, i) => [
              `Compás ${i + 1}`,
              Math.abs(q) < 0.001 ? 'completo' : `${q === 1 ? 'falta' : 'faltan'} ${numero(q, 2)}`,
            ])
          " />
        <h2 class="tit">Cuánto dura cada una</h2>
        <Datos :filas="FIGURAS.slice(0, 5).map(f => [f.nombre, f.t < 1 ? (f.t === 0.5 ? '½' : '¼') : f.t])"
      /></template>
      <template v-else
        ><h2 class="lema">Tu batería</h2>
        <p>Cada número es un tiempo. La «y» cae justo en medio de dos.</p>
        <Datos :filas="PISTAS.map(p => [p.nombre, `${E.bat[p.id].slice(0, cols).filter(Boolean).length} golpes`])"
      /></template>
    </template>
    <template #mas
      ><h2>Los dos números del compás</h2>
      <p>
        El de arriba dice cuántos tiempos hay. El de abajo dice qué figura vale un tiempo: el 4 es la negra.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.fila {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 16px;
  margin-bottom: 14px;
}
.figuras {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
  margin: 14px 0;
}
.figuras button {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 4px;
  padding: 8px 4px;
  font: inherit;
  line-height: 1.2;
  color: #1e293b;
  background: var(--p-surface-100);
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}
.figuras button:hover {
  background: var(--p-surface-200);
}
.figuras span {
  font-size: 0.95rem;
}
.figuras svg {
  height: 62px;
}
.bateria {
  display: grid;
  grid-template-columns: 5.5rem repeat(var(--n), 1fr);
  gap: 8px;
  align-items: center;
  padding: 16px;
  background: #fdf2f8;
  border-radius: 6px;
}
.bateria button {
  height: 74px;
  padding: 0;
  border: 2px solid #e5c5d6;
  background: #fff;
  border-radius: 6px;
  cursor: pointer;
}
.bateria .si {
  background: var(--c);
  border-color: var(--c);
}
.bateria .ya {
  outline: 3px solid #0369a1;
  outline-offset: 1px;
}
.num {
  text-align: center;
  font-weight: 700;
}
@media (max-width: 640px) {
  .figuras {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .bateria {
    grid-template-columns: repeat(var(--n), 1fr);
    gap: 5px;
    padding: 10px;
  }
  .bateria strong {
    grid-column: 1 / -1;
  }
  .bateria > span:first-child {
    display: none;
  }
  .bateria button {
    height: 46px;
  }
}
</style>
