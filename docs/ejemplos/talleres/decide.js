export default {
  nombre: 'La paga',
  tipo: 'decide',
  mision: [
    'Llega al final con ahorros.',
    'Compara lo que cuesta y lo que te aporta.',
    'Gastar no es malo si lo decides tú.',
  ],
  medidores: [
    ['ahorro', 'Ahorro', 40],
    ['animo', 'Ánimo', 50],
  ],
  pasos: [
    {
      texto: 'Es sábado y tus amigos van al cine.',
      /* [qué hago, cuánto cambia cada medidor, qué pasa] */
      ops: [
        ['Voy', { ahorro: -20, animo: 20 }, 'Lo pasas muy bien.'],
        ['Propongo ir al parque', { animo: 15 }, 'Os divertís sin gastar.'],
      ],
    },
  ],
  meta: m => m.ahorro >= 30 && m.animo >= 50,
  fin: m => (m.ahorro >= 30 ? 'Has guardado para otro día.' : 'Te has quedado casi sin nada.'),
};
