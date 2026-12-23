<script setup>
import { computed, reactive } from 'vue';
import Deslizador from '../../../componentes/Deslizador.vue';
import Opciones from '../../../componentes/Opciones.vue';
import Paso from '../../../componentes/Paso.vue';
import Simulador from '../../../componentes/Simulador.vue';
import Figura from './Figura.vue';
import Numero from './Numero.vue';
import { enPalabras, simple, suma } from './modelo.js';
import { MISIONES } from './misiones.js';

const MODOS = [
  { id: 'equivalentes', nombre: 'Equivalentes' },
  { id: 'comparar', nombre: 'Comparar' },
  { id: 'sumar', nombre: 'Sumar' },
];
const TIPOS = [
  { id: 'pizza', nombre: 'Pizza' },
  { id: 'barra', nombre: 'Barra' },
];
const E = reactive({ modo: 'equivalentes', tipo: 'pizza', a: { n: 1, d: 3 }, b: { n: 2, d: 5 }, k: 1 });

const partes = computed(() => (E.modo === 'equivalentes' ? [E.a] : [E.a, E.b]));
const cortada = computed(() => ({ n: E.a.n * E.k, d: E.a.d * E.k }));
const s = computed(() => suma(E.a, E.b));
const signo = computed(() => {
  const x = E.a.n * E.b.d - E.b.n * E.a.d;
  return x > 0 ? '>' : x < 0 ? '<' : '=';
});
const minima = computed(() => simple(s.value.total));
function corta(f, d) {
  f.d = d;
  f.n = Math.min(f.n, d);
}

const explica = computed(() => {
  if (E.modo === 'equivalentes') {
    return E.k === 1
      ? [
          'Corta sin cambiar la cantidad',
          'Usa el deslizador para cortar cada trozo en partes más pequeñas. Fíjate en lo coloreado.',
        ]
      : [
          'Vale lo mismo',
          `Has cortado cada trozo en ${E.k}. Hay ${E.k} veces más trozos, pero está coloreada la misma cantidad.`,
        ];
  }
  if (E.modo === 'comparar') {
    if (signo.value === '=') return ['Son iguales', 'Las dos figuras tienen coloreada la misma cantidad.'];
    const [mayor, menor] = signo.value === '>' ? [E.a, E.b] : [E.b, E.a];
    return [
      'No son iguales',
      `${enPalabras(mayor)} es más que ${enPalabras(menor)}.`.replace(/^./, l => l.toUpperCase()),
    ];
  }
  return E.a.d === E.b.d
    ? ['Los trozos ya son iguales', 'Solo hay que contar cuántos trozos coloreados hay en total.']
    : [
        'Primero, trozos iguales',
        `No se pueden sumar trozos de distinto tamaño. Cortamos las dos figuras en ${s.value.a.d} partes y entonces contamos.`,
      ];
});
</script>

<template>
  <Simulador titulo="Fracciones" :misiones="MISIONES" :estado="() => ({ ...E, a: { ...E.a }, b: { ...E.b } })">
    <template #titular><Opciones v-model="E.modo" :opciones="MODOS" etiqueta="Qué quieres hacer" /></template>
    <div class="mandos arriba"><Opciones v-model="E.tipo" :opciones="TIPOS" etiqueta="Dibujo" /></div>

    <div class="mesa" :class="[E.modo, E.tipo]">
      <template v-for="(f, i) in partes" :key="i">
        <span v-if="i" class="signo">{{ E.modo === 'comparar' ? signo : '+' }}</span>
        <div class="parte">
          <Figura :f="f" :tipo="E.tipo" :color="i ? '#2a78d6' : undefined" @pon="n => (f.n = n)" />
          <div class="controles">
            <Numero :f="f" grande />
            <div>
              <Paso v-model="f.n" nombre="Coloreados" :min="0" :max="f.d" />
              <Paso :model-value="f.d" nombre="Trozos" :min="1" :max="12" @update:model-value="d => corta(f, d)" />
            </div>
          </div>
        </div>
      </template>
      <template v-if="E.modo === 'equivalentes'">
        <span class="signo">=</span>
        <div class="parte">
          <Figura :f="cortada" :tipo="E.tipo" :juntos="E.k" fija />
          <div class="controles">
            <Numero :f="cortada" grande /><Deslizador
              v-model="E.k"
              nombre="Corta cada trozo en"
              :valor="String(E.k)"
              :min="1"
              :max="6"
            />
          </div>
        </div>
      </template>
    </div>

    <template v-if="E.modo === 'sumar'">
      <h2 class="total">En total</h2>
      <div class="resultado">
        <Figura :f="s.total" :tipo="E.tipo" :segundo="s.b.n" fija />
        <p class="cuenta">
          <Numero :f="s.a" /> + <Numero :f="s.b" /> = <Numero :f="s.total" /><template v-if="minima.d !== s.total.d">
            = <span v-if="minima.d === 1">{{ minima.n }}</span><Numero v-else :f="minima"
          /></template>
        </p>
      </div>
    </template>

    <template #principal>
      <div aria-live="polite">
        <h2 class="lema">{{ explica[0] }}</h2>
        <p>{{ explica[1] }}</p>
      </div>
      <p class="nota lectura">
        Se lee: <strong>{{ partes.map(enPalabras).join(E.modo === 'sumar' ? ' más ' : ' y ') }}</strong>.
      </p>
    </template>
    <template #mas>
      <h2>Numerador y denominador</h2>
      <p>
        El número de abajo es el <strong>denominador</strong>: en cuántas partes iguales se corta. El de arriba es el
        <strong>numerador</strong>: cuántas partes se cogen.
      </p>
      <h2>Las partes tienen que ser iguales</h2>
      <p>Si cortas una pizza en trozos distintos, no puedes decir que cada uno es un cuarto.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.arriba {
  margin: 0 0 18px;
}
.mesa {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 48px minmax(0, 1fr);
  align-items: center;
}
.mesa.barra {
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}
.signo {
  font-size: 2.5rem;
  font-weight: 700;
  text-align: center;
}
.parte {
  display: grid;
  gap: 14px;
}
.controles {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  min-height: 104px;
}
.controles > .deslizador {
  flex: 0 1 260px;
}
.total {
  margin-top: 22px;
}
.resultado {
  display: grid;
  gap: 14px;
}
.cuenta {
  font-size: 1.5rem;
  text-align: center;
  font-weight: 700;
}
.lectura {
  margin-top: 14px;
}
@media (max-width: 640px) {
  .mesa {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
  .mesa .parte :deep(.pizza svg) {
    width: 200px;
  }
}
</style>
