export const MISIONES = [
  {
    texto: 'Mira toda la historia y toca la etapa que duró más.',
    pista: 'Pulsa «Ver todo». Una ocupa casi toda la línea.',
    deTocar: true,
    logro:
      'La Prehistoria ocupa casi todo. Si la historia humana fuera un día entero, la escritura llegaría en los últimos 3 minutos.',
    prueba: s => s.tocada === 'prehistoria',
  },
  {
    texto: 'Acércate hasta que la Edad Contemporánea ocupe casi toda la línea.',
    pista: 'Toca su nombre en la lista, o usa el botón de acercar.',
    logro: 'Tiene poco más de 200 años, pero han pasado muchísimas cosas.',
    prueba: s => s.ini >= 1700 && s.fin >= 2000,
  },
  {
    texto: 'Encuentra los bisontes de Altamira y tócalos.',
    pista: 'Están al final de la Prehistoria. Acércate a los últimos 20.000 años.',
    deTocar: true,
    logro: 'Quienes los pintaron no sabían escribir, pero nos dejaron un mensaje.',
    prueba: s => s.tocada === 'altamira',
  },
  {
    texto: 'Toca el hecho con el que empieza la Edad Media.',
    pista: 'Busca el año 476. Prueba con «Últimos 6000 años».',
    deTocar: true,
    logro: 'La caída de Roma marca el paso de la Edad Antigua a la Edad Media.',
    prueba: s => s.tocada === 'caida',
  },
  {
    texto:
      '¿Quién vivió más cerca de la llegada a la Luna: Cleopatra o quienes hicieron la Gran Pirámide? Toca su nombre.',
    pista: 'Pulsa «Últimos 6000 años» y mira las distancias. Si no ves su nombre, acércate.',
    deTocar: true,
    logro: 'Cleopatra: unos 2.000 años antes de la Luna. La pirámide ya tenía 2.500 años cuando ella nació.',
    prueba: s => s.tocada === 'cleopatra',
  },
  {
    texto: 'Acércate hasta ver bien tu propia vida.',
    pista: 'Pon tu año de nacimiento en la pestaña «Etapas» y acércate a los últimos 50 años.',
    logro: 'Tú también formas parte de la historia.',
    prueba: s => s.fin - s.ini <= 60 && s.ini < s.nacer && s.fin > s.nacer,
  },
];
