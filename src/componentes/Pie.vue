<script setup>
/* Pie de todas las páginas: la guía del nivel, la invitación a colaborar, la privacidad, la licencia y el logo del estudio. */
import { computed } from 'vue';
import { NIVELES } from '../simuladores/niveles.js';
import { direccion } from '../paginas.js';
import LogoEzEz from './LogoEzEz.vue';
import sitio from '../../sitio.config.js';

const { nivel } = defineProps({ nivel: Object });
const guias = computed(() => (nivel ? [nivel] : NIVELES));
</script>

<template>
  <footer class="pie">
    <nav aria-label="Más páginas">
      <router-link v-for="n in guias" :key="n.id" :to="direccion(n.id, 'como-se-usa')">
        Cómo se usa: {{ n.nombre }}
      </router-link>
      <router-link :to="direccion('colaborar')">Colabora con el proyecto</router-link>
      <router-link :to="direccion('privacidad')">Privacidad y seguridad</router-link>
    </nav>
    <p>Gratis, sin anuncios, sin cookies y sin registrar datos de nadie.</p>
    <p>
      Hecho por {{ sitio.autor }}. Puedes usarlo y compartirlo gratis, sin fines comerciales y diciendo de quién es.
    </p>
    <a v-if="sitio.estudio" :href="sitio.estudio" class="estudio"><LogoEzEz /></a>
  </footer>
</template>

<style scoped>
.pie {
  padding: 18px 28px 28px;
  border-top: 1px solid var(--p-surface-200);
  font-size: 0.95rem;
  color: var(--p-surface-600);
}
nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
}
a {
  padding: 10px 0;
}
.estudio {
  display: inline-block;
  margin-top: 8px;
  color: var(--p-surface-900);
}
.estudio svg {
  display: block;
  height: 26px;
}
@media (max-width: 640px) {
  .pie {
    padding: 14px 16px 24px;
  }
}
</style>
