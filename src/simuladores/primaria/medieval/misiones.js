export const MISIONES = [
  {
    texto: 'Siembra trigo en los tres campos cuatro años seguidos.',
    pista: 'Deja los tres en «Trigo» y pulsa «Pasar un año» cuatro veces.',
    logro: 'La tierra se agota y cada año da menos.',
    prueba: s => s.soloTrigo >= 4,
  },
  {
    texto: 'Recupera un campo agotado hasta el 90 %.',
    pista: 'Déjalo en «Descanso» uno o dos años.',
    logro: 'A dejar la tierra sin sembrar se le llama barbecho.',
    prueba: s => s.recuperado,
  },
  {
    texto: 'Haz la rotación completa: que cada campo pase por trigo, cebada y descanso en tres años.',
    pista: 'Cada año, un campo de cada clase. Al año siguiente, cambia cada uno al que toca.',
    logro: 'Es la rotación trienal. Permitió dar de comer a más gente.',
    prueba: s => s.rotacion,
  },
  {
    texto: 'Consigue que la aldea no pase hambre seis años seguidos.',
    pista: 'Empieza de nuevo. Al principio hay algo de grano guardado, y el arado de hierro ayuda.',
    logro: 'Un año malo podía ser un desastre: por eso se guardaba grano.',
    prueba: s => s.sinHambre >= 6,
  },
  {
    texto: 'Guarda 60 sacos en el granero.',
    pista: 'Combina rotación y arado de hierro.',
    logro: 'Con lo que sobraba se podía vender en el mercado, y las ciudades volvieron a crecer.',
    prueba: s => s.granero >= 60,
  },
];
