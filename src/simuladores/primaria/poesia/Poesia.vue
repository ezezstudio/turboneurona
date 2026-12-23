<script setup>
import { computed, reactive } from 'vue';
import InputText from 'primevue/inputtext';
import { cola, mide, rima } from '../../../motor/silabas.js';
import { MISIONES } from './misiones.js';

const POEMAS = [
  {
    id: 'machado',
    nombre: 'Machado',
    autor: 'Antonio Machado, «Proverbios y cantares»',
    v: ['Caminante, son tus huellas', 'el camino y nada más;', 'caminante, no hay camino,', 'se hace camino al andar.'],
  },
  {
    id: 'espronceda',
    nombre: 'Espronceda',
    autor: 'José de Espronceda, «Canción del pirata»',
    v: [
      'Con diez cañones por banda,',
      'viento en popa, a toda vela,',
      'no corta el mar, sino vuela',
      'un velero bergantín;',
    ],
  },
  { id: 'propio', nombre: 'En blanco', autor: 'Tu poema', v: ['', '', '', ''] },
];
const E = reactive({ id: 'espronceda', v: [...POEMAS[1].v], tocado: false });
const poema = computed(() => POEMAS.find(p => p.id === E.id));
const versos = computed(() => E.v.map(t => ({ t, ...mide(t) })));
function pon(id) {
  E.id = id;
  E.v = [...POEMAS.find(p => p.id === id).v];
  E.tocado = false;
}
/* Dos versos que acaban en la misma palabra no riman: se repiten */
const ultima = t =>
  t
    .toLowerCase()
    .match(/[a-záéíóúüñ]+/g)
    ?.at(-1);
const pares = computed(() => {
  const o = [];
  for (let i = 0; i < 4; i++)
    for (let j = i + 1; j < 4; j++) {
      const r = ultima(E.v[i]) !== ultima(E.v[j]) && rima(E.v[i], E.v[j]);
      if (r) o.push({ i, j, r });
    }
  return o;
});
/* Esquema: a, b… para los que riman y un guion para los sueltos. Mayúscula si pasa de 8 sílabas. */
const letras = computed(() => {
  const l = [null, null, null, null];
  let k = 0;
  for (const p of [...pares.value].sort((a, b) => (a.r === 'consonante' ? 0 : 1) - (b.r === 'consonante' ? 0 : 1))) {
    if (l[p.i] === null && l[p.j] === null) l[p.i] = l[p.j] = k++;
    else if (l[p.i] === null) l[p.i] = l[p.j];
    else if (l[p.j] === null) l[p.j] = l[p.i];
  }
  const vistos = [];
  return l.map((q, i) => {
    if (q === null) return { t: '–', c: -1 };
    if (!vistos.includes(q)) vistos.push(q);
    const c = vistos.indexOf(q),
      t = 'ab'[c];
    return { t: versos.value[i].metrica > 8 ? t.toUpperCase() : t, c };
  });
});
const nota = f => (f > 0 ? 'Acaba en aguda: se suma 1.' : f < 0 ? 'Acaba en esdrújula: se resta 1.' : '');
</script>

<template>
  <Simulador
    titulo="Taller de poesía"
    pestana="La rima"
    :misiones="MISIONES"
    :estado="
      () => ({
        machado: E.id === 'machado',
        propio: E.id === 'propio' || E.tocado,
        rimas: pares.map(p => p.r),
        sinalefa: versos.some(v => v.silabas.some(s => s.une)),
        n: versos.map(v => v.metrica),
      })
    "
  >
    <template #titular
      ><Opciones :model-value="E.id" :opciones="POEMAS" etiqueta="Poema" @update:model-value="pon"
    /></template>
    <p class="nota autor">{{ E.tocado ? 'Tu versión' : poema.autor }}</p>
    <div v-for="(v, i) in versos" :key="i" class="verso">
      <InputText
        v-model="E.v[i]"
        :aria-label="`Verso ${i + 1}`"
        :placeholder="`Escribe el verso ${i + 1}`"
        maxlength="70"
        @update:model-value="E.tocado = true"
      />
      <strong class="cuenta">{{ v.metrica || '–' }}</strong><span class="letra" :class="`l${letras[i].c}`">{{
        letras[i].t
      }}</span>
      <p class="sil">
        <span v-for="(s, k) in v.silabas" :key="k" :class="{ une: s.une }">{{ s.t.replace(/‿/g, ' ') }}</span><em
          v-if="v.final"
          >{{ nota(v.final) }}</em
        >
      </p>
    </div>
    <p class="nota">
      El número son las sílabas del verso. En amarillo, las sinalefas. La letra dice con qué verso rima.
    </p>
    <template #principal>
      <h2 class="lema">{{ pares.length ? 'Hay rima' : 'Aún no rima nada' }}</h2>
      <p v-for="p in pares" :key="`${p.i}${p.j}`" class="par">
        Versos {{ p.i + 1 }} y {{ p.j + 1 }}: rima <strong>{{ p.r }}</strong>.
        {{
          p.r === 'consonante'
            ? `Suenan igual desde la última vocal fuerte: -${cola(E.v[p.i]).sonido}.`
            : `Coinciden las vocales: ${cola(E.v[p.i]).vocales.split('').join('-')}.`
        }}
      </p>
      <Datos
        :filas="[
          ['Sílabas', versos.map(v => v.metrica || '–').join(', ')],
          ['Esquema', letras.map(l => l.t).join(' ')],
        ]"
      />
    </template>
    <template #mas
      ><h2>Cómo se cuentan</h2>
      <p>
        Primero se unen las sinalefas. Después se mira la última palabra: si es aguda se suma una sílaba y si es
        esdrújula se resta una.
      </p>
      <p class="nota">
        El contador sigue las reglas más comunes. Un poeta puede saltárselas a propósito y separar una sinalefa para que
        le cuadre el verso.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.autor {
  margin-bottom: 12px;
}
.verso {
  display: grid;
  grid-template-columns: 1fr 54px 44px;
  gap: 6px 12px;
  align-items: center;
  margin-bottom: 14px;
}
.verso :deep(input) {
  width: 100%;
  font-size: 1.25rem;
  padding: 10px 14px;
}
.cuenta {
  font-size: 2rem;
  text-align: center;
  line-height: 1;
}
.letra {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  font-weight: 700;
  font-size: 1.25rem;
  border-radius: 50%;
  background: var(--p-surface-100);
  color: var(--p-surface-700);
}
.l0 {
  background: #0369a1;
  color: #fff;
}
.l1 {
  background: #a21caf;
  color: #fff;
}
.sil {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  min-height: 34px;
}
.sil span {
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--p-surface-100);
}
.sil .une {
  background: #fde047;
}
.sil em {
  font-style: normal;
  color: var(--p-surface-600);
  margin-left: 6px;
}
.par {
  margin: 10px 0;
}
@media (max-width: 640px) {
  .verso {
    grid-template-columns: 1fr 36px 42px;
    gap: 6px 8px;
  }
  .verso :deep(input) {
    font-size: 1.1rem;
    padding: 10px;
  }
  .cuenta {
    font-size: 1.5rem;
  }
}
</style>
