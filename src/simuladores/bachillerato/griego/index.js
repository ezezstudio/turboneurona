import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Leer griego',
  curso: '1.º y 2.º',
  texto: 'Aprende el alfabeto y reconoce palabras que ya usas.',
  cursos: {
    1: [
      'El alfabeto griego tiene 24 letras. Muchas las conoces por las matemáticas: α, β, π, σ. Ojo con las que engañan: ρ es r, ν es n, η es e larga, χ suena como j y ω es o larga.',
      'El griego antiguo tenía cinco casos: nominativo, vocativo, acusativo, genitivo y dativo. Y tiene artículo: ὁ, ἡ, τό.',
      'Miles de palabras nuestras, sobre todo de ciencia, son griegas.',
    ],
    2: [
      'El espíritu áspero (ʽ) sobre la vocal inicial se transcribe con h: ἵππος, hippos, da «hipódromo». El suave no suena.',
      'Para transcribir: υ da i o y, φ da f, χ da c o qu, θ da t, κ da c. Así, ψυχή da «psique» y φιλοσοφία, «filosofía».',
      'La voz media, el aoristo y el participio son lo más propio del verbo griego.',
    ],
    mas1: [
      [
        'De dónde viene',
        'Los griegos lo tomaron de los fenicios y le añadieron las vocales. Del griego salieron el latino y el cirílico.',
      ],
    ],
    mas2: [
      ['La alfa privativa', 'ἀ- o ἀν- niega: átomo, «que no se puede cortar»; anónimo, «sin nombre».'],
      [
        'Los plurales neutros',
        'En griego, un sujeto neutro plural lleva el verbo en singular: τὰ ζῷα τρέχει, «los animales corren».',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Lee',
        tipo: 'responde',
        ayuda: [
          ['α β γ δ ε ζ', 'a b g d e ds'],
          ['η θ ι κ λ μ', 'e z i k l m'],
          ['ν ξ ο π ρ σ/ς', 'n x o p r s'],
          ['τ υ φ χ ψ ω', 't ü f j ps o'],
        ],
        preguntas: [
          {
            cita: 'λόγος',
            p: '¿Cómo se lee?',
            ops: ['lógos', 'lóyos', 'nógos'],
            explica: 'Palabra, razón: biología, diálogo, lógica.',
          },
          {
            cita: 'δῆμος',
            p: '¿Cómo se lee?',
            ops: ['démos', 'dímor', 'lémos'],
            explica: 'Pueblo: democracia. η es una e larga.',
          },
          {
            cita: 'χρόνος',
            p: '¿Cómo se lee?',
            ops: ['jrónos', 'xpóvos', 'jróvos'],
            explica: 'Tiempo: crónica, cronómetro. ρ es r y ν es n.',
          },
          {
            cita: 'ἵππος',
            p: '¿Cómo se transcribe?',
            ops: ['híppos', 'íppos', 'írros'],
            explica: 'El signo sobre la ι es un espíritu áspero: h. Caballo: hipódromo.',
          },
          { cita: 'ψυχή', p: '¿Cómo se lee?', ops: ['psüjé', 'füjé', 'psüxé'], explica: 'Alma: psicología.' },
        ],
        mision: [
          'Lee las cinco palabras.',
          'Las que se parecen a las nuestras a veces engañan: ρ, ν, χ, η.',
          'Ya puedes leer un letrero en Atenas.',
        ],
      },
      {
        nombre: 'Raíces que ya usas',
        tipo: 'compone',
        junta: '',
        pide: 'Forma la palabra española a partir de sus raíces.',
        frases: [
          {
            pide: 'Gobierno (κράτος) del pueblo (δῆμος)',
            piezas: ['demo', 'cracia'],
            sobran: ['mono', 'logía'],
            explica: 'Democracia.',
          },
          {
            pide: 'Miedo (φόβος) a los espacios cerrados',
            piezas: ['claustro', 'fobia'],
            sobran: ['filia', 'agora'],
            explica: 'Claustrofobia. «Claustro» es latino: hay mezclas.',
          },
          {
            pide: 'Estudio (λόγος) de la vida (βίος)',
            piezas: ['bio', 'logía'],
            sobran: ['geo', 'grafía'],
            explica: 'Biología.',
          },
          {
            pide: 'Buena (εὖ) voz (φωνή)',
            piezas: ['eu', 'fonía'],
            sobran: ['dis', 'fobia'],
            explica: 'Eufonía: que suena bien.',
          },
          {
            pide: 'Dolor (ἄλγος) de los nervios (νεῦρον)',
            piezas: ['neur', 'algia'],
            sobran: ['nost', 'itis'],
            explica: 'Neuralgia. Y «nostalgia» es el dolor por no poder volver.',
          },
        ],
        mision: [
          'Forma las cinco palabras.',
          'Busca la raíz en griego y léela en voz alta.',
          'Entender las raíces ahorra memorizar.',
        ],
      },
      {
        nombre: 'Casos y artículo',
        tipo: 'clasifica',
        cajas: [
          ['n', 'Nominativo', 'sujeto'],
          ['a', 'Acusativo', 'directo'],
          ['g', 'Genitivo', '«de…»'],
          ['d', 'Dativo', '«a, para…»'],
        ],
        cosas: [
          ['ὁ λόγος', 'n', '-ος, con el artículo ὁ.'],
          ['τὸν λόγον', 'a', '-ον, con τόν.'],
          ['τοῦ λόγου', 'g', '-ου: «de la palabra».'],
          ['τῷ λόγῳ', 'd', '-ῳ, con la iota debajo.'],
          ['οἱ λόγοι', 'n', '-οι: plural.'],
          ['τοὺς λόγους', 'a', '-ους: plural.'],
          ['τῶν λόγων', 'g', '-ων: genitivo plural de todas las declinaciones.'],
          ['τοῖς λόγοις', 'd', '-οις: plural.'],
        ],
        mision: [
          'Coloca las ocho formas.',
          'El artículo acaba casi igual que el nombre: es una pista gratis.',
          'Con el artículo aprendido, media declinación está hecha.',
        ],
      },
      {
        nombre: 'Traduce',
        tipo: 'compone',
        frases: [
          {
            pide: 'Ὁ διδάσκαλος τοὺς μαθητὰς παιδεύει.',
            piezas: ['El maestro', 'educa', 'a los alumnos'],
            sobran: ['Los alumnos', 'del maestro'],
            explica: 'Διδάσκαλος: didáctico. Μαθητής: matemáticas, «lo que se aprende».',
          },
          {
            pide: 'Οἱ θεοὶ τὸν οἶκον τοῦ ἀνθρώπου φυλάττουσιν.',
            piezas: ['Los dioses', 'guardan', 'la casa', 'del hombre'],
            sobran: ['El dios', 'al hombre'],
            explica: 'Θεός: teología. Οἶκος: economía, ecología. Ἄνθρωπος: antropología.',
          },
          {
            pide: 'Ἡ θάλαττα καλή ἐστιν.',
            piezas: ['El mar', 'es', 'hermoso'],
            sobran: ['malo', 'son'],
            explica: 'Θάλαττα es femenino en griego. Καλός: caligrafía.',
          },
        ],
        mision: [
          'Traduce las tres oraciones.',
          'Mira los artículos y la terminación del verbo: -ει, él; -ουσι(ν), ellos.',
          'Has traducido griego de hace 2.400 años.',
        ],
      },
    ],
  },
  dibujo: lamina('#dbeafe', d => {
    ['α', 'β', 'γ', 'δ', 'λ', 'π', 'φ', 'ω'].forEach((t, i) => {
      const x = 28 + (i % 4) * 35,
        y = 28 + Math.floor(i / 4) * 36;
      d.caja(x - 14, y - 15, 28, 30, i % 2 ? '#1d4ed8' : '#fff', 3);
      d.texto(t, x, y + 1, 21, i % 2 ? '#fff' : '#1e3a8a');
    });
  }),
};
