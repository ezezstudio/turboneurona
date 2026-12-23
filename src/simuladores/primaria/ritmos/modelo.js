const cabeza = llena =>
    `<ellipse rx="11" ry="7.500" transform="rotate(-20)" fill="${llena ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="4"/>`,
  palo = '<path d="M10 -3V-56" stroke="currentColor" stroke-width="4"/>',
  cola = y =>
    `<path d="M10 ${y}Q12 ${y + 14} 24 ${y + 24}Q20 ${y + 12} 10 ${y + 10}z" fill="currentColor" stroke="currentColor" stroke-width="2"/>`;
/* t: cuánto dura, contando la negra como 1 tiempo */
export const FIGURAS = [
  { id: 'redonda', nombre: 'Redonda', t: 4, d: cabeza(false) },
  { id: 'blanca', nombre: 'Blanca', t: 2, d: cabeza(false) + palo },
  { id: 'negra', nombre: 'Negra', t: 1, d: cabeza(true) + palo },
  { id: 'corchea', nombre: 'Corchea', t: 0.5, d: cabeza(true) + palo + cola(-56) },
  { id: 'semicorchea', nombre: 'Semicorchea', t: 0.25, d: cabeza(true) + palo + cola(-56) + cola(-40) },
  {
    id: 'snegra',
    nombre: 'Silencio de negra',
    t: 1,
    calla: true,
    d: '<path d="M-6 -48L8 -30Q-6 -20 8 -4Q-10 -8 -2 10" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>',
  },
  {
    id: 'scorchea',
    nombre: 'Silencio de corchea',
    t: 0.5,
    calla: true,
    d: '<circle cx="-6" cy="-34" r="6" fill="currentColor"/><path d="M-6 -30Q6 -28 12 -38L0 4" fill="none" stroke="currentColor" stroke-width="4"/>',
  },
];
export const figura = id => FIGURAS.find(f => f.id === id);
export const COMPASES = [2, 3, 4].map(n => ({ id: n, nombre: `${n}/4` }));
export const PISTAS = [
  { id: 'platillo', nombre: 'Platillo', color: '#d97706' },
  { id: 'caja', nombre: 'Caja', color: '#be185d' },
  { id: 'bombo', nombre: 'Bombo', color: '#1d4ed8' },
];
export const dura = l => l.reduce((a, id) => a + figura(id).t, 0);
/* Batería hecha con el audio del navegador, sin archivos */
export function bateria() {
  const a = new AudioContext(),
    ruido = a.createBuffer(1, a.sampleRate * 0.4, a.sampleRate),
    r = ruido.getChannelData(0);
  for (let i = 0; i < r.length; i++) r[i] = Math.random() * 2 - 1;
  const gana = (t, v, d) => {
    const g = a.createGain();
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    g.connect(a.destination);
    return g;
  };
  const sopla = (t, v, d, tipo, f) => {
    const s = a.createBufferSource(),
      q = a.createBiquadFilter();
    s.buffer = ruido;
    q.type = tipo;
    q.frequency.value = f;
    s.connect(q).connect(gana(t, v, d));
    s.start(t);
    s.stop(t + d);
  };
  const tono = (t, v, d, f, f2) => {
    const o = a.createOscillator();
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + d);
    o.connect(gana(t, v, d));
    o.start(t);
    o.stop(t + d);
  };
  return {
    a,
    toca: {
      platillo: t => sopla(t, 0.16, 0.07, 'highpass', 7000),
      caja: t => {
        sopla(t, 0.3, 0.16, 'highpass', 1400);
        tono(t, 0.18, 0.1, 210, 140);
      },
      bombo: t => tono(t, 0.7, 0.28, 130, 42),
      palma: (t, d = 0.2) => {
        tono(t, 0.28, Math.max(0.12, Math.min(d, 1.8)), 440, 438);
      },
      pulso: (t, fuerte) => tono(t, fuerte ? 0.1 : 0.05, 0.04, fuerte ? 1500 : 1000, 900),
    },
  };
}
