<script setup>
import Button from 'primevue/button';
import { SIMULADORES } from './simuladores/catalogo.js';
</script>

<template>
  <header class="barra">
    <router-link to="/" class="marca">Simuladores de Primaria</router-link>
    <nav aria-label="Simuladores">
      <router-link v-for="s in SIMULADORES" :key="s.id" v-slot="{ href, navigate, isActive }" :to="`/${s.id}`" custom>
        <Button as="a" :href="href" :label="s.titulo" :severity="isActive ? undefined : 'secondary'" text
          :aria-current="isActive ? 'page' : undefined" @click="navigate" />
      </router-link>
    </nav>
  </header>
  <router-view />
</template>
