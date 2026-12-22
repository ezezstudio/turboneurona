import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

/* Tema de PrimeVue: azul como color principal y mandos grandes, fáciles de
   tocar con el dedo en una tableta o una pizarra digital. */
export const tema = definePreset(Aura, {
  semantic: {
    primary: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map(n => [n, `{sky.${n}}`])),
    colorScheme: {
      light: {
        primary: { color: '{sky.700}', contrastColor: '#ffffff', hoverColor: '{sky.800}', activeColor: '{sky.900}' },
      },
    },
  },
  components: {
    slider: {
      track: { size: '6px' },
      handle: { width: '26px', height: '26px', content: { width: '20px', height: '20px' } },
    },
  },
});
