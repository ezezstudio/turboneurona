import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'La era de los descubrimientos',
  curso: '2.º',
  texto: 'Sigue en el mapa las rutas de los siglos XV y XVI.',
  cursos: {
    2: [
      'En el siglo XV, Portugal y Castilla buscaban una ruta por mar hacia las especias de Asia. Portugal rodeó África. Castilla apoyó el plan de Colón: ir hacia el oeste.',
      'En 1492 Colón llegó a unas islas de América. Entre 1519 y 1522, la expedición de Magallanes y Elcano dio la primera vuelta al mundo.',
    ],
    mas2: [
      [
        'Consecuencias',
        'El encuentro cambió la comida de medio mundo: de América llegaron el tomate, la patata o papa, el maíz y el cacao. Pero también llevó a América guerras, trabajo forzado y enfermedades que mataron a millones de personas.',
      ],
      [
        'Tordesillas',
        'En 1494, Castilla y Portugal se repartieron las tierras con una línea imaginaria en el Atlántico. Por eso en Brasil se habla portugués.',
      ],
      ['Los instrumentos', 'La brújula, el astrolabio y la carabela hicieron posibles estos viajes.'],
    ],
  },
  dibujo: lamina('#0ea5e9', d => {
    d.traza('M44 60H116L104 78H56Z', '#78350f');
    d.linea(
      [
        [80, 60],
        [80, 12],
      ],
      '#451a03',
      3,
    );
    d.linea(
      [
        [58, 60],
        [58, 24],
      ],
      '#451a03',
      2.5,
    );
    d.traza('M82 14C108 22 108 46 82 54Z', '#fff');
    d.traza('M60 26C76 32 76 48 60 54Z', '#fff');
    d.linea(
      [
        [92, 26],
        [92, 42],
      ],
      '#dc2626',
      3,
    );
    d.linea(
      [
        [85, 34],
        [99, 34],
      ],
      '#dc2626',
      3,
    );
    for (let i = 0; i < 5; i++) d.traza(`M${i * 34} 84q8-6 17 0t17 0`, null, '#bae6fd', 2.5);
  }),
  taller: {
    pestana: 'Las rutas',
    retos: [
      {
        nombre: 'Hasta la India',
        tipo: 'ordena',
        pide: 'Ordena el avance portugués y castellano.',
        mision: [
          'Ordena siete viajes.',
          'Primero, la costa de África; después, los océanos.',
          'En treinta años cambió el mapa del mundo.',
        ],
        cosas: [
          ['Bartolomé Díaz dobla el sur de África', '1488.'],
          ['Colón llega a las Antillas', '12 de octubre de 1492.'],
          ['Tratado de Tordesillas', '1494.'],
          ['Vasco de Gama llega a la India', '1498.'],
          ['Cabral llega a Brasil', '1500.'],
          ['Núñez de Balboa ve el Pacífico', '1513.'],
          ['Elcano completa la vuelta al mundo', '1522.'],
        ],
      },
      {
        nombre: 'La vuelta al mundo',
        tipo: 'senala',
        mapa: [-120, 48, 150, -60],
        texto: 'La expedición salió con cinco naves y unos 240 hombres. Volvieron 18 en la nao Victoria.',
        ayuda: [
          ['Sevilla y Sanlúcar', 'salida y llegada'],
          ['Estrecho de Magallanes', 'punta de América'],
          ['Filipinas', 'muere Magallanes'],
          ['Molucas', 'las islas de las especias'],
        ],
        puntos: [
          ['Sanlúcar de Barrameda', -6.4, 36.8, 'de allí salieron en 1519 y allí volvieron en 1522.'],
          ['Bahía de Río de Janeiro', -43.2, -22.9, 'primera escala en América.'],
          ['Estrecho de Magallanes', -70.5, -53.5, 'tardaron más de un mes en cruzarlo.'],
          ['Filipinas', 124, 10.3, 'Magallanes murió allí en 1521.'],
          ['Islas Molucas', 127.4, 0.8, 'cargaron clavo, que pagó el viaje.'],
          ['Cabo de Buena Esperanza', 18.5, -34.3, 'Elcano lo dobló sin poder parar.'],
        ],
        mision: [
          'Sigue la primera vuelta al mundo.',
          'Empieza en España, ve hacia el oeste y vuelve por África.',
          'Demostró en la práctica que todos los océanos se comunican.',
        ],
      },
      {
        nombre: 'Lo que cruzó el océano',
        tipo: 'clasifica',
        cajas: [
          ['a', 'De América a Europa'],
          ['e', 'De Europa a América'],
        ],
        mision: [
          'Di en qué dirección viajó cada cosa.',
          'Piensa en platos que no existían en la Edad Media: el gazpacho no llevaba tomate.',
          'A este intercambio se le llama colombino.',
        ],
        cosas: [
          ['Patata o papa', 'a', 'viene de los Andes.'],
          ['Caballo', 'e', 'allí había desaparecido hacía miles de años.'],
          ['Tomate', 'a', 'se cultivaba en México.'],
          ['Trigo', 'e', 'era el cereal del Mediterráneo.'],
          ['Viruela', 'e', 'causó una mortandad enorme.'],
          ['Cacao', 'a', 'mayas y mexicas lo bebían.'],
          ['Maíz', 'a', 'era la base de su alimentación.'],
          ['Caña de azúcar', 'e', 'viene de Asia y la llevaron los europeos.'],
        ],
      },
      {
        nombre: 'Dos miradas',
        tipo: 'responde',
        mision: [
          'Piensa en el encuentro desde los dos lados.',
          'Distingue los hechos de las palabras con que se cuentan.',
          'Una misma historia cambia según quién la escribe.',
        ],
        preguntas: [
          {
            p: '¿Por qué hay quien prefiere no decir «descubrimiento»?',
            ops: [
              'Porque allí ya vivían millones de personas',
              'Porque Colón nunca llegó a América',
              'Porque fue antes de 1492',
            ],
            explica: 'Para los europeos fue un descubrimiento. Para ellos, una llegada.',
          },
          {
            p: '¿Qué defendió Bartolomé de las Casas?',
            ops: ['Que no se maltratara a los indígenas', 'Que se abandonara América', 'Que se prohibiera el comercio'],
            explica: 'Sus denuncias influyeron en las Leyes Nuevas de 1542.',
          },
          {
            p: '¿Qué causó más muertes entre la población indígena?',
            ops: ['Las enfermedades llegadas de Europa', 'El clima', 'Los viajes por mar'],
            explica: 'No tenían defensas contra la viruela o el sarampión. También hubo guerras y trabajo forzado.',
          },
        ],
      },
    ],
  },
};
