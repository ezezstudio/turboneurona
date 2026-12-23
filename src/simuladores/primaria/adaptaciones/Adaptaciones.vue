<script setup>
import { computed, reactive } from 'vue';
import { LUGARES, RASGOS, examina, puntos } from './modelo.js';
import { MISIONES } from './misiones.js';

const E = reactive({
  lugar: 'desierto',
  a: { piel: 'denso', color: 'verde', orejas: 'chicas', patas: 'garras', comida: 'fruta' },
});
const l = computed(() => LUGARES.find(q => q.id === E.lugar)),
  ex = computed(() => examina(E.lugar, E.a)),
  p = computed(() => puntos(ex.value));
const C = computed(() => ({ arena: '#dba55a', blanco: '#fbfdff', verde: '#6fa35a', gris: '#7f98ad' })[E.a.color]);
const juicio = computed(() =>
  p.value >= 100
    ? 'Está perfectamente adaptado'
    : p.value >= 70
      ? 'Se las arregla bien'
      : p.value >= 45
        ? 'Lo pasa mal'
        : 'No sobreviviría',
);
const pelos = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * 6.283;
  return [Math.cos(a), Math.sin(a)];
});
const PATAS = [-78, -34, 44, 88];
</script>

<template>
  <Simulador
    titulo="Diseña un animal"
    pestana="Cómo le va"
    :misiones="MISIONES"
    :estado="() => ({ lugar: E.lugar, puntos: p })"
  >
    <template #titular><Opciones v-model="E.lugar" :opciones="LUGARES" etiqueta="Dónde vive" /></template>
    <Tablero recorta :ancho="960" :alto="420" :etiqueta="`Tu animal en: ${l.nombre}`">
      <rect width="960" height="420" :fill="l.cielo" />
      <template v-if="E.lugar === 'desierto'"
        ><circle cx="830" cy="70" r="42" fill="#fbbf24" /><path
          d="M0 280Q230 190 460 275T960 250V420H0z"
          fill="#e8c07a" /><path
          d="M150 330V200M150 270H110V225M150 250H190V210"
          stroke="#4e8550"
          stroke-width="24"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
      /></template>
      <template v-if="E.lugar === 'polo'"
        ><path d="M0 290L120 170L210 250L330 140L470 280H960V420H0z" fill="#e4eef5" /><path
          d="M640 270L720 190L800 270z"
          fill="#d3e3ee"
      /></template>
      <template v-if="E.lugar === 'selva'"
        ><g v-for="x in [70, 230, 760, 900]" :key="x"
          ><rect :x="x - 16" y="60" width="32" height="300" fill="#6b4a2b" /><ellipse
            :cx="x"
            cy="50"
            rx="130"
            ry="66"
            fill="#2f7a3a" /><ellipse :cx="x + 40" cy="90" rx="80" ry="40" fill="#3f9146" /></g
      ></template>
      <template v-if="E.lugar === 'mar'"
        ><path d="M0 30Q120 10 240 30T480 30T720 30T960 30V0H0z" fill="#cfe9f7" /><path
          v-for="x in [90, 160, 830, 880]"
          :key="x"
          :d="`M${x} 400q-22 -50 0 -90t0 -80`"
          stroke="#2f7d4f"
          stroke-width="12"
          fill="none"
          stroke-linecap="round"
      /></template>
      <path d="M0 340Q300 318 620 338T960 330V420H0z" :fill="l.suelo" />
      <g
        :transform="E.lugar === 'mar' ? 'translate(480 200)' : 'translate(480 250)'"
        stroke="#334155"
        stroke-width="4"
        stroke-linejoin="round"
      >
        <template v-if="E.a.patas === 'aletas'"
          ><path d="M-128 6Q-190 -44 -196 -20Q-176 4 -200 36Q-180 52 -128 20z" :fill="C" /><path
            d="M-40 52Q-80 110 -30 96Q10 84 20 56z"
            :fill="C" /></template
        ><g v-else
          ><g v-for="x in PATAS" :key="x" :transform="`translate(${x} 50)`"
            ><rect x="-13" y="0" width="26" height="46" :fill="C" /><ellipse
              v-if="E.a.patas === 'anchas'"
              cx="6"
              cy="48"
              rx="32"
              ry="11"
              :fill="C" /><g v-else
              ><ellipse cx="5" cy="46" rx="19" ry="10" :fill="C" /><path
                d="M14 44q12 4 10 16M8 48q8 4 5 14M22 40q12 2 14 12"
                fill="none"
                stroke-width="5" /></g></g
          ><path d="M-124 4Q-196 -10 -180 -66" fill="none" :stroke="C" stroke-width="22" stroke-linecap="round"
        /></g>
        <g v-if="E.a.piel === 'denso'" :stroke="C" stroke-width="11" stroke-linecap="round"
          ><path v-for="(q, i) in pelos" :key="i" :d="`M${q[0] * 122} ${q[1] * 62}L${q[0] * 146 - 6} ${q[1] * 84 + 8}`"
        /></g>
        <ellipse rx="130" ry="68" :fill="C" /><ellipse
          v-if="E.a.piel === 'lisa'"
          cx="-20"
          cy="-34"
          rx="66"
          ry="12"
          fill="#fff"
          stroke="none"
          opacity=".45"
        /><g v-if="E.a.piel === 'corto'" stroke-width="2.5" opacity=".4"
          ><path v-for="i in 14" :key="i" :d="`M${-90 + ((i * 53) % 170)} ${-36 + ((i * 31) % 70)}l-9 5`"
        /></g>
        <g v-if="E.a.orejas !== 'no'"
          ><path
            :d="
              E.a.orejas === 'grandes'
                ? 'M108 -84Q62 -190 112 -196Q146 -160 136 -90zM150 -88Q160 -190 204 -174Q214 -120 176 -80z'
                : 'M108 -84Q98 -112 118 -112Q134 -102 132 -90zM152 -90Q158 -114 176 -108Q184 -92 172 -80z'
            "
            :fill="C"
        /></g>
        <circle cx="144" cy="-40" r="56" :fill="C" /><ellipse cx="188" cy="-26" rx="25" ry="18" :fill="C" /><circle
          cx="207"
          cy="-32"
          r="7"
          fill="#1e293b"
        /><circle cx="156" cy="-54" r="7" fill="#1e293b" stroke="none" /><circle
          cx="158"
          cy="-56"
          r="2.4"
          fill="#fff"
          stroke="none"
        /><path
          :d="p >= 70 ? 'M176 -12Q190 0 204 -14' : p >= 45 ? 'M178 -10H202' : 'M178 -4Q190 -16 202 -4'"
          fill="none"
          stroke-linecap="round"
        />
      </g>
      <g transform="translate(700 330)" stroke="#334155" stroke-width="2.5"
        ><template v-if="E.a.comida === 'semillas'"
          ><ellipse
            v-for="i in 9"
            :key="i"
            :cx="(i * 29) % 80"
            :cy="(i * 17) % 34"
            rx="9"
            ry="6"
            fill="#d6a14a" /></template
        ><template v-else-if="E.a.comida === 'fruta'"
          ><circle cx="10" cy="14" r="17" fill="#dc2626" /><circle cx="46" cy="20" r="17" fill="#f59e0b" /></template
        ><path v-else d="M0 14Q34 -12 66 14L86 0V30L66 16Q34 40 0 14z" fill="#94a3b8"
      /></g>
    </Tablero>
    <div class="rasgos">
      <div v-for="r in RASGOS" :key="r.id">
        <span>{{ r.nombre }}</span><Opciones
          v-model="E.a[r.id]"
          :opciones="r.op.map(([id, nombre]) => ({ id, nombre }))"
          :etiqueta="r.nombre"
        />
      </div>
    </div>
    <template #principal
      ><h2 class="lema">{{ juicio }}</h2>
      <div class="barra" role="img" :aria-label="`Adaptación: ${p} de 100`">
        <span :style="{ width: p + '%' }"></span>
      </div>
      <p>{{ l.texto }}</p>
      <ul class="notas">
        <li v-for="r in ex" :key="r.id">
          <i :class="['pi', r.v > 0 ? 'pi-check bien' : r.v < 0 ? 'pi-times mal' : 'pi-minus']" aria-hidden="true"></i
          >{{ r.p }}
        </li>
      </ul></template
    >
    <template #mas
      ><h2>Nadie elige sus rasgos</h2>
      <p>
        En la naturaleza, los animales nacen un poco distintos unos de otros. Los que encajan mejor en su lugar viven
        más y tienen más crías, que heredan sus rasgos. Así, después de miles de años, la especie está adaptada.
      </p>
      <h2>También se adaptan las costumbres</h2>
      <p>
        Dormir de día en el desierto, hibernar o viajar a sitios cálidos en invierno también son adaptaciones.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.rasgos {
  display: grid;
  gap: 8px;
  margin-top: 14px;
}
.rasgos > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
}
.rasgos span {
  min-width: 62px;
  font-weight: 700;
}
.barra {
  height: 14px;
  margin: 8px 0 14px;
  background: var(--p-surface-100);
  border-radius: 4px;
  overflow: hidden;
}
.barra span {
  display: block;
  height: 100%;
  background: #15803d;
}
.notas {
  list-style: none;
  padding: 0;
  margin-top: 12px;
}
.notas li {
  display: flex;
  gap: 10px;
  padding: 6px 0;
  border-bottom: 1px solid var(--p-surface-200);
}
.notas i {
  margin-top: 5px;
}
.bien {
  color: #15803d;
}
.mal {
  color: #b91c1c;
}
</style>
