import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El mundo en dos bloques',
  curso: '4.º',
  texto: 'Sitúa en el mapa los lugares clave de la Guerra Fría.',
  cursos: {
    4: [
      'Después de 1945, el mundo se dividió en dos bloques. El occidental, capitalista, lo dirigía Estados Unidos. El oriental, comunista, la Unión Soviética. Se llamó Guerra Fría porque no se enfrentaron directamente, pero sí en guerras de otros países.',
      'Cada bloque tenía su alianza militar: la OTAN, desde 1949, y el Pacto de Varsovia, desde 1955. Terminó con la caída del Muro de Berlín, en 1989, y el fin de la URSS, en 1991.',
    ],
    mas4: [
      [
        'El equilibrio del terror',
        'Los dos tenían armas nucleares para destruirse. Atacar era suicidarse, y eso frenó la guerra directa.',
      ],
      [
        'Los no alineados',
        'En 1955, en Bandung, muchos países recién independizados dijeron que no querían elegir bando.',
      ],
      ['España', 'Franco firmó acuerdos con Estados Unidos en 1953. España entró en la OTAN en 1982.'],
    ],
  },
  dibujo: lamina('#e2e8f0', d => {
    d.caja(0, 0, 80, 90, '#0369a1');
    d.caja(80, 0, 80, 90, '#b91c1c');
    d.caja(74, 0, 12, 90, '#94a3b8');
    for (let i = 0; i < 6; i++)
      d.linea(
        [
          [74, i * 16],
          [86, i * 16],
        ],
        '#475569',
        1.5,
      );
    d.texto('OTAN', 37, 45, 18, '#fff');
    d.texto('URSS', 124, 45, 18, '#fff');
  }),
  taller: {
    pestana: 'La Guerra Fría',
    retos: [
      {
        nombre: 'Lugares clave',
        tipo: 'senala',
        mapa: [-130, 75, 150, -12],
        ayuda: [
          ['Berlín', 'ciudad partida'],
          ['Cuba', 'misiles en 1962'],
          ['Corea', 'guerra de 1950 a 1953'],
          ['Vietnam', 'derrota de Estados Unidos'],
          ['Suez', 'canal de 1956'],
        ],
        puntos: [
          ['Washington', -77, 38.9, 'capital del bloque occidental.'],
          ['Moscú', 37.6, 55.8, 'capital del bloque oriental.'],
          ['Berlín', 13.4, 52.5, 'un muro la partió de 1961 a 1989.'],
          ['Cuba', -79, 22, 'en 1962 estuvo a punto de empezar una guerra nuclear.'],
          ['Corea', 127.5, 37.5, 'sigue dividida en dos.'],
          ['Vietnam', 107, 15, 'la guerra acabó en 1975.'],
          ['Canal de Suez', 32.5, 30, 'Egipto lo nacionalizó en 1956.'],
          ['Afganistán', 66, 34, 'la URSS lo invadió en 1979.'],
        ],
        mision: [
          'Sitúa los ocho puntos calientes de la Guerra Fría.',
          'Las guerras ocurrieron lejos de las dos capitales.',
          'Fría en Washington y en Moscú, pero muy caliente en Corea o en Vietnam.',
        ],
      },
      {
        nombre: '¿De qué bloque?',
        tipo: 'clasifica',
        cajas: [
          ['o', 'Occidental'],
          ['e', 'Oriental'],
          ['n', 'No alineado'],
        ],
        mision: [
          'Reparte países, alianzas e ideas.',
          'La OTAN y el Pacto de Varsovia eran los dos paraguas.',
          'La mitad del mundo intentó quedarse fuera.',
        ],
        cosas: [
          ['OTAN', 'o', 'se fundó en 1949.'],
          ['Pacto de Varsovia', 'e', 'se fundó en 1955.'],
          ['Plan Marshall', 'o', 'ayuda de Estados Unidos para reconstruir Europa.'],
          ['Polonia', 'e', 'quedó bajo influencia soviética.'],
          ['India de Nehru', 'n', 'impulsó el movimiento de los no alineados.'],
          ['República Federal de Alemania', 'o', 'la parte occidental.'],
          ['Economía planificada por el Estado', 'e', 'no había empresas privadas importantes.'],
          ['Yugoslavia de Tito', 'n', 'era comunista, pero no obedecía a Moscú.'],
          ['República Democrática Alemana', 'e', 'la parte oriental, a pesar del nombre.'],
        ],
      },
      {
        nombre: 'De Yalta al final',
        tipo: 'ordena',
        mision: [
          'Ordena la Guerra Fría.',
          'El muro se construyó antes de la crisis de Cuba.',
          'Duró más de cuarenta años y acabó sin batalla.',
        ],
        cosas: [
          ['Conferencia de Yalta', '1945. Los aliados se reparten la influencia.'],
          ['Bloqueo de Berlín', '1948 a 1949. Occidente la abasteció por aire.'],
          ['Guerra de Corea', '1950 a 1953.'],
          ['Muro de Berlín', '1961.'],
          ['Crisis de los misiles de Cuba', 'Octubre de 1962.'],
          ['Salida de Estados Unidos de Vietnam', '1973.'],
          ['Gorbachov llega al poder', '1985.'],
          ['Cae el muro', '9 de noviembre de 1989.'],
          ['Desaparece la URSS', 'Diciembre de 1991.'],
        ],
      },
    ],
  },
};
