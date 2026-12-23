const suma = l => l.reduce((a, b) => a + b, 0);
export const MISIONES = [
  {
    texto: 'Haz que «Más Libros» gane las elecciones.',
    pista: 'Dale más votos que a los demás.',
    logro: 'Ha ganado, pero mira si tiene mayoría para decidir sola.',
    prueba: s => s.esc[1] > Math.max(s.esc[0], s.esc[2], s.esc[3]),
  },
  {
    texto: 'Consigue una mayoría absoluta con menos de la mitad de los votos.',
    pista: 'Reparte el resto de los votos entre varias listas pequeñas.',
    logro: 'El reparto favorece un poco a las listas grandes.',
    prueba: s => s.esc.some((e, i) => e > s.n / 2 && s.votos[i] < suma(s.votos) / 2),
  },
  {
    texto: 'Deja a una lista con votos pero sin ningún escaño.',
    pista: 'Con pocos escaños, a las listas pequeñas no les toca ninguno.',
    logro: 'Esos votos se quedan sin representante. Pasa más cuantos menos escaños hay.',
    prueba: s => s.esc.some((e, i) => !e && s.votos[i] > 0),
  },
  {
    texto: 'Forma un pacto: junta listas hasta tener más de la mitad de los escaños.',
    pista: 'Que nadie tenga mayoría absoluta y marca dos listas o más en «Pacto».',
    logro: 'Cuando nadie tiene mayoría, hay que ponerse de acuerdo.',
    prueba: s => s.pacto.length >= 2 && suma(s.pacto.map(i => s.esc[i])) > s.n / 2 && Math.max(...s.esc) <= s.n / 2,
  },
  {
    texto: 'Cambia el reparto sin tocar los votos ni el número de escaños.',
    pista: 'Con 15 escaños, la lista más pequeña tiene alguno. Sube la barrera hasta dejarla fuera.',
    logro: 'Las reglas del reparto también deciden el resultado.',
    prueba: s => s.regla,
  },
];
