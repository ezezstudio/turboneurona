export const MISIONES = [
  {
    texto: 'Haz chocar dos continentes hasta que salga una cordillera.',
    pista: 'Elige «Chocan dos continentes» y avanza el tiempo.',
    logro: 'Así nacieron el Himalaya y los Pirineos.',
    prueba: s => s.id === 'choque' && s.t > 0.85,
  },
  {
    texto: 'Consigue una fila de volcanes al borde de un continente.',
    pista: 'Una placa de océano tiene que hundirse bajo un continente.',
    logro: 'La placa que se hunde hace que se funda roca, y el magma sube. Es lo que pasa en los Andes.',
    prueba: s => s.id === 'hunde' && s.t > 0.85,
  },
  {
    texto: 'Abre un océano: crea suelo nuevo.',
    pista: 'Las placas tienen que separarse.',
    logro: 'El Atlántico se ensancha unos pocos centímetros cada año.',
    prueba: s => s.id === 'separan' && s.t > 0.85,
  },
  {
    texto: 'Provoca terremotos sin que salgan montañas ni volcanes.',
    pista: 'Las placas se rozan de lado, sin chocar ni separarse.',
    logro: 'Se quedan enganchadas y, de pronto, se sueltan. Pasa en la falla de San Andrés, en California.',
    prueba: s => s.id === 'rozan' && s.t > 0.6,
  },
];
