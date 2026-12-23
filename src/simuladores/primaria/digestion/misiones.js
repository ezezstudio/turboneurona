export const MISIONES = [
  {
    texto: 'Mastica bien el bocado y envíalo al estómago.',
    pista: 'Pulsa el botón de cada órgano hasta que acabe su trabajo.',
    logro: 'Masticar bien le ahorra mucho trabajo al estómago.',
    prueba: s => s.k >= 2,
  },
  {
    texto: 'Consigue que los nutrientes pasen a la sangre.',
    pista: 'Eso ocurre en el intestino delgado.',
    logro: 'Son los puntos que salen hacia los vasos rojos. Van a todas las células de tu cuerpo.',
    prueba: s => s.k >= 4 || (s.k === 3 && s.hecho >= 5),
  },
  {
    texto: 'Termina el viaje.',
    pista: 'Sigue hasta el final del tubo.',
    logro: 'El viaje completo dura entre uno y tres días.',
    prueba: s => s.k === 5,
  },
  {
    texto: 'Repítelo con otro alimento y compara lo que aporta.',
    pista: 'Elige pan, pollo o manzana, y llega al final.',
    logro: 'Cada alimento da cosas distintas. Por eso hay que comer de todo.',
    prueba: s => s.probadas >= 2,
  },
];
