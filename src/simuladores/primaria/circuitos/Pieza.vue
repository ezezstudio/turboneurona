<script setup>
/* Una pieza dibujada en horizontal, de 0 a 100, sobre la línea y = 0. */
defineProps({ p: Object, brillo: { type: Number, default: 0 } });
</script>

<template>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path v-if="p.tipo === 'cable'" d="M0 0H100" stroke="#c2571a" stroke-width="7" />
    <g v-else-if="p.tipo === 'bombilla'">
      <path d="M0 0H30M70 0H100" stroke="#c2571a" stroke-width="7" />
      <circle v-if="brillo > 0.02" cx="50" cy="0" :r="26 + 24 * brillo" fill="#ffd23f" :opacity="0.18 + 0.3 * brillo" />
      <circle
        cx="50"
        cy="0"
        r="21"
        :fill="
          brillo > 0.02 ? `rgb(255 ${Math.round(236 - 20 * brillo)} ${Math.round(190 - 130 * brillo)})` : '#eef2f6'
        "
        stroke="#475569"
        stroke-width="3"
      />
      <path
        d="M31 0h7l4 -9 5 18 6 -18 5 18 4 -9h7"
        :stroke="brillo > 0.02 ? '#b45309' : '#64748b'"
        stroke-width="2.5"
      />
    </g>
    <g v-else-if="p.tipo === 'pila'">
      <path d="M0 0H18M82 0H100" stroke="#c2571a" stroke-width="7" />
      <g :transform="p.vuelta ? 'rotate(180 50 0)' : ''">
        <rect x="16" y="-15" width="60" height="30" rx="4" fill="#1f7a4d" stroke="none" /><rect
          x="54"
          y="-15"
          width="22"
          height="30"
          rx="4"
          fill="#d9a520"
          stroke="none"
        /><rect x="76" y="-7" width="7" height="14" rx="2" fill="#94a3b8" stroke="none" />
        <path d="M24 0h12M59 0h12M65 -6v12" stroke="#fff" stroke-width="3.5" />
      </g>
    </g>
    <g v-else>
      <path d="M0 0H26M74 0H100" stroke="#c2571a" stroke-width="7" />
      <path :d="p.abierto ? 'M28 0L68 -26' : 'M28 0H72'" stroke="#334155" stroke-width="7" /><circle
        cx="27"
        cy="0"
        r="6"
        fill="#fff"
        stroke="#334155"
        stroke-width="3"
      /><circle cx="73" cy="0" r="6" fill="#fff" stroke="#334155" stroke-width="3" />
    </g>
  </g>
</template>
