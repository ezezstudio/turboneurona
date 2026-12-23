export const MISIONES = [
  {
    texto: 'Quita todos los zorros y deja pasar 3 años. ¿Qué les pasa a los conejos y a las plantas?',
    pista: 'Pulsa el botón de quitar zorros y espera sin tocar nada más.',
    alInstante: true,
    logro: 'Sin zorros hay muchos más conejos, y las plantas casi desaparecen.',
    prueba: s => s.zorros === 0 && s.sinTocar >= 36 && s.conejos > 100,
  },
  {
    texto: 'Ahora quita los conejos cuando haya zorros. ¿Los zorros sobreviven?',
    pista: 'Pulsa «Empezar de nuevo», quita los conejos y espera.',
    alInstante: true,
    logro: 'Sin conejos, los zorros se quedan sin comida y desaparecen.',
    prueba: s => s.conejos === 0 && s.zorros === 0 && s.huboZorros,
  },
  {
    texto: 'Los zorros no comen plantas. Aun así, ¿les afecta una sequía? Baja la lluvia y espera.',
    pista: 'Empieza de nuevo y pon la lluvia por debajo de la mitad.',
    alInstante: true,
    logro: 'Sí les afecta: menos lluvia, menos plantas, menos conejos y menos zorros. Todo está conectado.',
    prueba: s => s.lluvia <= 50 && s.zorros < 5 && s.huboZorros && s.sinTocar >= 6,
  },
  {
    texto: 'Suelta muchos zorros de golpe, hasta tener más de 40. ¿Qué pasa después?',
    pista: 'Pon pausa, pulsa varias veces «Añadir zorros», continúa y mira las gráficas.',
    alInstante: true,
    logro: 'Primero casi acaban con los conejos. Luego pasan hambre y ellos también disminuyen.',
    prueba: s => s.maxZorros > 40 && s.zorros < 20 && s.sinTocar >= 6,
  },
  {
    texto: 'Consigue que plantas, conejos y zorros vivan juntos 10 años sin que toques nada.',
    pista: 'Empieza de nuevo, con lluvia normal, y ten paciencia. Puedes ir más rápido.',
    alInstante: true,
    logro: 'Es un ecosistema en equilibrio: las poblaciones suben y bajan, pero ninguna desaparece.',
    prueba: s => s.sinTocar >= 120 && s.plantas > 50 && s.conejos > 5 && s.zorros > 2,
  },
];
