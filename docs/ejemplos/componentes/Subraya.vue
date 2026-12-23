<script setup>
import { ref } from 'vue';
import Subraya from '../../../src/componentes/Subraya.vue';

const TROZOS = [{ t: 'El perro' }, { t: 'corre', verbo: true }, { t: 'por el parque' }];
const marcados = ref({});
const marca = i => {
  marcados.value = { ...marcados.value, [i]: TROZOS[i].verbo ? 'bien' : 'mal' };
};
</script>

<template>
  <p>Toca el verbo.</p>
  <Subraya :trozos="TROZOS" :marcados="marcados" etiqueta="Frase" @toca="marca" />
</template>
