/* Valores orientativos de un niño o niña de unos 10 años */
export const ACTIVIDADES = [
  { id: 'dormir', nombre: 'Dormir', pulso: 65, aire: 17, texto: 'Los músculos descansan. El corazón late despacio.' },
  { id: 'sentado', nombre: 'Estar sentado', pulso: 85, aire: 20, texto: 'El cuerpo gasta poca energía.' },
  { id: 'andar', nombre: 'Andar', pulso: 110, aire: 28, texto: 'Las piernas trabajan y piden un poco más de oxígeno.' },
  {
    id: 'correr',
    nombre: 'Correr',
    pulso: 170,
    aire: 45,
    texto: 'Los músculos necesitan mucho oxígeno. El corazón y los pulmones van a toda prisa.',
  },
];
/* Subir es más rápido que recuperarse */
export const acerca = (v, meta, dt) => v + (meta - v) * (1 - Math.exp(-dt / (meta > v ? 5 : 9)));
