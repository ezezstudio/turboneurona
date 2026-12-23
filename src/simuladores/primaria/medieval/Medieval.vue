<script setup>
import { computed, reactive } from 'vue';
import Message from 'primevue/message';
import { anada, COME, cultivo, CULTIVOS, FAMILIAS, inicio } from './modelo.js';
import { MISIONES } from './misiones.js';

const nuevo = () => ({
  campos: inicio(),
  ano: 1,
  granero: 30,
  arado: false,
  r: null,
  hist: [],
  sinHambre: 0,
  hambre: 0,
  soloTrigo: 0,
  bajo: [false, false, false],
  recuperado: false,
});
const E = reactive(nuevo()),
  GASTO = FAMILIAS * COME;
function pasa() {
  const r = anada(E.campos, E.arado),
    queda = E.granero + r.queda - GASTO;
  E.r = { ...r, ano: E.ano, falta: Math.max(0, -queda) };
  E.granero = Math.max(0, queda);
  E.sinHambre = queda >= 0 ? E.sinHambre + 1 : 0;
  if (queda < 0) E.hambre++;
  E.soloTrigo = E.campos.every(c => c.siembra === 'trigo') ? E.soloTrigo + 1 : 0;
  E.hist.push(E.campos.map(c => c.siembra));
  E.campos.forEach((c, i) => {
    if (c.tierra < 50) E.bajo[i] = true;
    c.tierra = r.tierra[i];
    if (c.tierra < 50) E.bajo[i] = true;
    if (E.bajo[i] && c.tierra >= 90) E.recuperado = true;
  });
  E.ano++;
}
const rotacion = computed(() => {
  const h = E.hist.slice(-3);
  return (
    h.length === 3 && [0, 1, 2].every(i => new Set(h.map(a => a[i])).size === 3) && h.every(a => new Set(a).size === 3)
  );
});
const partes = computed(
  () =>
    E.r && [
      ['Para la iglesia (diezmo)', E.r.iglesia, '#7c3aed'],
      ['Para el señor', E.r.senor, '#b91c1c'],
      ['Para sembrar', E.r.semilla, '#a16207'],
      ['Para las familias', E.r.queda, '#15803d'],
    ],
);
const surcos = c => Array.from({ length: 6 }, (_, i) => 18 + i * 25);
</script>

<template>
  <Simulador
    titulo="La aldea medieval"
    pestana="La cosecha"
    :misiones="MISIONES"
    :estado="
      () => ({ soloTrigo: E.soloTrigo, recuperado: E.recuperado, rotacion, sinHambre: E.sinHambre, granero: E.granero })
    "
  >
    <Tablero recorta :ancho="960" :alto="500" etiqueta="La aldea con el castillo y tres campos">
      <rect width="960" height="500" fill="#dbeafe" /><path d="M0 190Q240 110 480 180T960 150V500H0z" fill="#b5cc8a" />
      <g stroke="#475569" stroke-width="2.500"
        ><rect x="744" y="70" width="140" height="100" fill="#cbd5e1" /><path
          v-for="x in [724, 868]"
          :key="x"
          :d="`M${x} 172V40h9v10h9V40h9v10h9V40h9V172z`"
          fill="#94a3b8" /><path d="M796 170v-34a18 18 0 0 1 36 0v34z" fill="#78350f"
      /></g>
      <g stroke="#6b5638" stroke-width="2.500"
        ><rect x="430" y="110" width="60" height="70" fill="#e2e8f0" /><rect
          x="490"
          y="70"
          width="32"
          height="110"
          fill="#e2e8f0" /><path d="M484 70L506 36L528 70zM424 112L460 82L490 112z" fill="#c8553d" /><path
          d="M506 36V16M499 23H513" /><g v-for="x in [60, 160, 262, 600]" :key="x"
          ><rect :x="x" y="140" width="62" height="42" fill="#efe3c8" /><path
            :d="`M${x - 10} 142L${x + 31} 104L${x + 72} 142z`"
            fill="#c9a14a" /><rect :x="x + 24" y="156" width="15" height="26" fill="#78350f" /></g
      ></g>
      <g v-for="(c, i) in E.campos" :key="c.nombre" :transform="`translate(${24 + i * 310},236)`"
        ><rect
          width="292"
          height="170"
          :fill="cultivo(c.siembra).color"
          stroke="#6b5638"
          stroke-width="3"
          :fill-opacity="0.35 + (0.65 * c.tierra) / 100"
        /><g stroke="#5b4326" stroke-opacity=".45" stroke-width="3"
          ><path v-for="y in surcos(c)" :key="y" :d="`M8 ${y + 12}H284`" /></g
        ><g v-if="c.siembra !== 'barbecho'" :fill="c.siembra === 'trigo' ? '#a16207' : '#3f6212'"
          ><template v-for="y in surcos(c)" :key="y"
            ><ellipse
              v-for="k in Math.round(4 + c.tierra / 9)"
              :key="k"
              :cx="8 + ((k - 0.5) * 276) / Math.round(4 + c.tierra / 9)"
              :cy="y + 4"
              rx="3.500"
              ry="9" /></template
        ></g>
        <text x="0" y="200" font-size="22" font-weight="700" fill="#1e293b">{{ c.nombre }}</text><text
          x="0"
          y="230"
          font-size="19"
          fill="#334155"
          >Tierra al {{ c.tierra }} %</text
        ></g
      >
    </Tablero>
    <div class="campos">
      <div v-for="c in E.campos" :key="c.nombre">
        <p>
          <strong>{{ c.nombre }}</strong>
        </p>
        <Opciones v-model="c.siembra" :opciones="CULTIVOS" :etiqueta="c.nombre" />
      </div>
    </div>
    <div class="mandos">
      <Button :label="`Pasar un año (año ${E.ano})`" icon="pi pi-sun" @click="pasa" /><Button
        :label="E.arado ? 'Volver al arado de madera' : 'Usar arado de hierro'"
        severity="secondary"
        @click="E.arado = !E.arado"
      /><Button label="Empezar de nuevo" icon="pi pi-undo" severity="secondary" @click="Object.assign(E, nuevo())" />
    </div>
    <template #principal>
      <template v-if="E.r"
        ><h2 class="lema">Año {{ E.r.ano }}: {{ E.r.total }} sacos</h2>
        <div class="barra" aria-hidden="true">
          <span v-for="[n, v, k] in partes" :key="n" :style="{ flexGrow: v, background: k }"></span>
        </div>
        <p v-for="[n, v, k] in partes" :key="n" class="parte">
          <i :style="{ background: k }"></i>{{ n }}<strong>{{ v }}</strong>
        </p>
        <Message :severity="E.r.falta ? 'error' : 'success'" class="sep">{{
          E.r.falta ? `Han faltado ${E.r.falta} sacos: la aldea ha pasado hambre.` : 'Ha habido comida para todos.'
        }}</Message></template
      >
      <p v-else>Elige qué se siembra en cada campo y pasa el primer año.</p>
      <Datos
        :filas="[
          ['En el granero', `${E.granero} sacos`],
          ['Comen al año', `${GASTO} sacos`],
          ['Años sin hambre', E.sinHambre],
        ]"
      />
    </template>
    <template #mas
      ><p class="nota">
        Las cantidades son inventadas. Lo que pagaban los campesinos cambiaba mucho según el lugar y la época, y además
        trabajaban gratis algunos días en las tierras del señor.
      </p></template
    >
  </Simulador>
</template>

<style scoped>
.campos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 12px 20px;
  margin: 16px 0;
}
.barra {
  display: flex;
  gap: 2px;
  height: 22px;
  margin: 10px 0;
}
.barra span {
  flex-basis: 0;
}
.parte {
  display: flex;
  align-items: center;
  gap: 8px;
}
.parte strong {
  margin-left: auto;
}
.parte i {
  width: 14px;
  height: 14px;
  border-radius: 4px;
}
.sep {
  margin: 12px 0;
}
</style>
