/* Sonidos sencillos: suena([440, 550], { dura, retraso, armonicos: [1, .5, .3] }). Siempre después de pulsar un botón. */
let audio;
export function suena(notas, { dura = 0.6, retraso = 0, armonicos } = {}) {
  audio ??= new AudioContext();
  audio.resume().catch(() => {}); /* se queja si se calla antes de empezar */
  const t = audio.currentTime + retraso,
    v = audio.createGain();
  v.gain.setValueAtTime(0, t);
  v.gain.linearRampToValueAtTime(0.22 / Math.sqrt(notas.length), t + 0.02);
  v.gain.setValueAtTime(0.22 / Math.sqrt(notas.length), t + dura * 0.7);
  v.gain.linearRampToValueAtTime(0, t + dura);
  v.connect(audio.destination);
  for (const f of notas) {
    const o = audio.createOscillator();
    o.frequency.value = f;
    if (armonicos)
      o.setPeriodicWave(
        audio.createPeriodicWave(new Float32Array(armonicos.length + 1), new Float32Array([0, ...armonicos])),
      );
    else o.type = 'triangle';
    o.connect(v);
    o.start(t);
    o.stop(t + dura + 0.05);
  }
}
export const calla = () => {
  audio?.close();
  audio = undefined;
};
/* Frecuencia de una nota, contada en semitonos desde el do central */
export const frecuencia = semitonos => 440 * 2 ** ((semitonos - 9) / 12);
