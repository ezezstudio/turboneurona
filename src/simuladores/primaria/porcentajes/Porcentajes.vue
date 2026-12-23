<script setup>
import { computed, reactive } from 'vue';
import { numero } from '../../../motor/lienzo.js';
import { limita } from '../../../motor/usos.js';
import { simple } from '../fracciones/modelo.js';
import Numero from '../fracciones/Numero.vue';
import { MISIONES } from './misiones.js';

const E = reactive({ n: 35, total: 80 });
const f = computed(() => simple({ n: E.n, d: 100 }));
/* Se colorea por orden, de izquierda a derecha y de arriba abajo */
const casilla = (x, y) => limita(Math.floor(y), 0, 9) * 10 + limita(Math.floor(x), 0, 9) + 1;
const toca = (x, y) => (x > 0 && y > 0 && x < 10 && y < 10 ? 'cuadro' : null);
const pon = (x, y) => {
  E.n = casilla(x, y) === 1 && x < 0.3 ? 0 : casilla(x, y);
};
</script>

<template>
  <Simulador
    titulo="Fracción, decimal y porcentaje"
    pestana="Cuánto es"
    :misiones="MISIONES"
    :estado="() => ({ ...E })"
  >
    <div class="mesa">
      <Tablero
        :ancho="10.2"
        :alto="10.2"
        :etiqueta="`Cuadrícula de 100 cuadros con ${E.n} coloreados`"
        :toca="toca"
        :mueve="(k, x, y) => pon(x, y)"
        @pulsa="pon"
      >
        <rect
          v-for="i in 100"
          :key="i"
          :x="((i - 1) % 10) + 0.1"
          :y="Math.floor((i - 1) / 10) + 0.1"
          width=".92"
          height=".92"
          rx=".08"
          :fill="i <= E.n ? '#15803d' : '#fff'"
          stroke="#86b89a"
          stroke-width=".04"
        />
      </Tablero>
      <dl>
        <div>
          <dt>Porcentaje</dt>
          <dd>{{ E.n }} %</dd>
        </div>
        <div>
          <dt>Decimal</dt>
          <dd>{{ numero(E.n / 100, 2) }}</dd>
        </div>
        <div>
          <dt>Fracción</dt>
          <dd>
            <Numero :f="{ n: E.n, d: 100 }" /><template v-if="f.d !== 100 && E.n">
              = <Numero v-if="f.d > 1" :f="f" /><template v-else>1</template></template
            >
          </dd>
        </div>
      </dl>
    </div>
    <div class="mandos">
      <Deslizador v-model="E.n" nombre="Cuadros coloreados" :valor="`${E.n} de 100`" :min="0" :max="100" />
    </div>
    <template #principal>
      <h2>¿Cuánto es el {{ E.n }} % de una cantidad?</h2>
      <Paso v-model="E.total" nombre="Cantidad" :min="0" :max="1000" />
      <svg viewBox="0 0 100 12" class="tira" role="img" :aria-label="`${E.n} % de ${E.total}`">
        <rect width="100" height="12" fill="#e2e8f0" />
        <rect :width="E.n" height="12" fill="#15803d" />
      </svg>
      <p class="cifra">{{ numero((E.total * E.n) / 100, 2) }}</p>
      <p class="nota">{{ E.total }} : 100 × {{ E.n }}. Quedan {{ numero((E.total * (100 - E.n)) / 100, 2) }}.</p>
    </template>
    <template #mas>
      <h2>Tres maneras de decir lo mismo</h2>
      <p>1/2, 0,5 y 50 % son la misma cantidad. Usamos una u otra según nos convenga.</p>
      <h2>Porcentajes fáciles</h2>
      <p>El 50 % es la mitad. El 25 % es la cuarta parte. El 10 % se halla dividiendo entre 10.</p>
    </template>
  </Simulador>
</template>

<style scoped>
.mesa {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 40px;
  align-items: center;
}
dl {
  display: grid;
  gap: 22px;
  min-width: 190px;
}
dt {
  color: var(--p-surface-600);
}
dd {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.3;
}
.tira {
  display: block;
  width: 100%;
  margin: 14px 0 10px;
  border-radius: 4px;
}
@media (max-width: 640px) {
  .mesa {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  dl {
    grid-template-columns: auto auto auto;
  }
  dd {
    font-size: 1.25rem;
  }
}
</style>
