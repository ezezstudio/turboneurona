export const MISIONES = [
  {
    texto: 'Cifra la palabra HOLA con la clave 3.',
    pista: 'Escríbela en «Cifrar» y mueve la clave hasta 3.',
    logro: 'Cada letra ha avanzado tres puestos: la H se convierte en K.',
    prueba: s => s.modo === 'cifrar' && s.salida.trim() === 'KRÑD',
  },
  {
    texto: 'Lee el primer mensaje interceptado.',
    pista: 'En «Interceptar», pon la clave que te dicen.',
    logro: 'Para descifrar se hace al revés: se retroceden las mismas letras.',
    prueba: s => s.leidos.includes(1),
  },
  {
    texto: 'Descubre la clave del segundo mensaje.',
    pista: 'Prueba claves hasta que se entienda. Las palabras cortas ayudan.',
    logro: 'A probar todas las claves se le llama ataque por fuerza bruta.',
    prueba: s => s.leidos.includes(2),
  },
  {
    texto: 'Descubre el tercero en 3 intentos o menos.',
    pista:
      'La letra más repetida será la E. Cuenta cuántos puestos hay desde la E hasta ella y pon esa clave. Si gastas los intentos, pulsa «Volver a intentarlo».',
    logro: 'Eso es analizar frecuencias. Lo describió el sabio árabe Al-Kindi hace más de mil años.',
    prueba: s => s.leidos.includes(3) && s.intentos3 <= 3,
  },
  {
    texto: 'Cifra un mensaje tuyo de 15 letras o más y descífralo después.',
    pista: 'Escríbelo en «Cifrar», pulsa «Descifrar este mensaje» y pon la clave.',
    logro: 'Ya puedes mandar mensajes secretos. Eso sí, tu amigo tiene que saber la clave.',
    prueba: s => s.vuelta,
  },
];
