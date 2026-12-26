/* Lee en voz alta palabras y frases en inglés con la voz del propio dispositivo.
   Solo se usan voces instaladas en él: las demás mandarían el texto a otra empresa para leerlo, y aquí no se envía nada.
   Hay dispositivos sin voz en inglés, así que ninguna actividad puede depender de escuchar. */
import { ref } from 'vue';

const LENTA = 0.85;
const voz = () => {
  const hay = speechSynthesis.getVoices().filter(v => v.localService && /^en\b/i.test(v.lang));
  return hay.find(v => /^en[-_]GB/i.test(v.lang)) ?? hay[0];
};
const puede = typeof window !== 'undefined' && 'speechSynthesis' in window;

/* Si hay voz. Los navegadores tardan un momento en decir cuáles tienen. */
export const hayVoz = ref(false);
if (puede) {
  const mira = () => (hayVoz.value = !!voz());
  mira();
  speechSynthesis.addEventListener?.('voiceschanged', mira);
}
export function lee(texto) {
  if (!hayVoz.value) return;
  const frase = new SpeechSynthesisUtterance(texto);
  frase.voice = voz();
  frase.lang = frase.voice.lang;
  frase.rate = LENTA;
  speechSynthesis.cancel();
  speechSynthesis.speak(frase);
}
export const callaVoz = () => puede && speechSynthesis.cancel();
