import { lamina } from '../../../motor/dibujo.js';

const ET = [
  ['v', 'Verbo'],
  ['n', 'Nominativo: sujeto'],
  ['a', 'Acusativo: directo'],
  ['g', 'Genitivo: «de…»'],
  ['d', 'Dativo: «a, para…»'],
  ['b', 'Ablativo: circunstancia'],
];

export default {
  titulo: 'Traducir latín',
  curso: '1.º y 2.º',
  texto: 'Busca el verbo, mira los casos y monta la traducción.',
  cursos: {
    1: [
      'Para traducir una oración latina: primero busca el verbo y mira su persona; después, un nominativo que concuerde; luego, el acusativo; al final, lo demás.',
      'El latín no tiene artículos: tú los pones. El verbo suele ir al final, y el adjetivo concuerda con su sustantivo aunque estén lejos.',
      'Las terminaciones mandan: «Puella poetam amat» y «Poetam puella amat» dicen lo mismo.',
    ],
    2: [
      'El ablativo absoluto es un nombre y un participio en ablativo, sueltos del resto: «Urbe capta», «tomada la ciudad» o «cuando tomaron la ciudad».',
      'La oración de infinitivo lleva su sujeto en acusativo: «Dicunt Caesarem venire», «Dicen que César viene».',
      '«Cum» con subjuntivo suele ser «como» o «al» + infinitivo. «Ut» con subjuntivo, «para que» o «que».',
    ],
    mas1: [
      ['Falsos amigos', '«Bellum» es guerra, no bello. «Hostis», enemigo. «Ora» puede ser «orillas».'],
      ['Diccionario', 'Los sustantivos se buscan por el nominativo; los verbos, por la primera persona del presente.'],
    ],
    mas2: [
      ['César', '«La guerra de las Galias» usa la tercera persona para hablar de sí mismo: parece más objetivo.'],
      ['Participios', 'El de presente (-ns, -ntis) es activo; el de perfecto (-tus), casi siempre pasivo.'],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Los casos',
        tipo: 'analiza',
        pide: 'Marca el papel de cada palabra.',
        etiquetas: ET,
        textos: [
          [
            ['Dominus', 'n', '-us: sujeto.'],
            ['servo', 'd', '-o con «dar»: a quién.'],
            ['librum', 'a', '-um: qué.'],
            ['dat', 'v', '«Da».'],
          ],
          [
            ['Milites', 'n', 'Concuerda con un verbo en plural.'],
            ['urbem', 'a', '-em: directo.'],
            ['magna virtute', 'b', 'Dice con qué: con gran valor.'],
            ['defendunt', 'v', '-nt: ellos.'],
          ],
          [
            ['Filia', 'n', 'Concuerda con «videt».'],
            ['reginae', 'g', '«De la reina».'],
            ['naves', 'a', 'Aquí es acusativo plural: el verbo está en singular y no puede ser el sujeto.'],
            ['in portu', 'b', '«En el puerto».'],
            ['videt', 'v', '«Ve».'],
          ],
          [
            ['Consulis', 'g', '«Del cónsul».'],
            ['verba', 'a', 'Es neutro plural: «las palabras».'],
            ['cives', 'n', 'Concuerda con «audiunt».'],
            ['audiunt', 'v', '«Oyen».'],
          ],
        ],
        mision: [
          'Analiza las cuatro oraciones.',
          'El verbo dice si el sujeto es singular o plural: úsalo para decidir.',
          'Con el análisis hecho, traducir es casi solo escribir.',
        ],
      },
      {
        nombre: 'Monta la traducción',
        tipo: 'compone',
        frases: [
          {
            pide: 'Dominus servo librum dat.',
            piezas: ['El señor', 'da', 'un libro', 'al esclavo'],
            sobran: ['del esclavo', 'El libro'],
            vale: ['El señor da al esclavo un libro'],
            explica: '«Servo» es dativo.',
          },
          {
            pide: 'Milites urbem magna virtute defendunt.',
            piezas: ['Los soldados', 'defienden', 'la ciudad', 'con gran valor'],
            sobran: ['El soldado', 'de la ciudad'],
            vale: [
              'Los soldados defienden con gran valor la ciudad',
              'con gran valor Los soldados defienden la ciudad',
            ],
            explica: 'El ablativo dice el modo.',
          },
          {
            pide: 'Consulis verba cives audiunt.',
            piezas: ['Los ciudadanos', 'oyen', 'las palabras', 'del cónsul'],
            sobran: ['El cónsul', 'a los ciudadanos'],
            explica: 'Aunque «consulis» vaya primero, es un genitivo.',
          },
          {
            pide: 'Bella gerebant Romani.',
            piezas: ['Los romanos', 'hacían', 'guerras'],
            sobran: ['bellas', 'hacen'],
            explica: '«Bella» es el plural de «bellum», guerra. El imperfecto lleva -ba-.',
          },
        ],
        mision: [
          'Traduce las cuatro oraciones.',
          'Empieza por el sujeto y sigue con el verbo.',
          'El orden del español no es el del latín: por eso hay que mirar las terminaciones.',
        ],
      },
      {
        nombre: 'Construcciones',
        tipo: 'compone',
        frases: [
          {
            pide: 'Urbe capta, hostes fugerunt.',
            piezas: ['Tomada', 'la ciudad,', 'los enemigos', 'huyeron'],
            sobran: ['los huéspedes', 'huyen'],
            explica: 'Ablativo absoluto: una oración suelta.',
          },
          {
            pide: 'Dicunt Caesarem venire.',
            piezas: ['Dicen', 'que', 'César', 'viene'],
            sobran: ['a César', 'para que'],
            explica: 'El acusativo es el sujeto del infinitivo.',
          },
          {
            pide: 'Venio ut te videam.',
            piezas: ['Vengo', 'para', 'verte'],
            sobran: ['porque', 'viéndote'],
            explica: '«Ut» con subjuntivo: finalidad.',
          },
          {
            pide: 'Cum Caesar venisset, legati pacem petiverunt.',
            piezas: ['Como', 'César había llegado,', 'los embajadores', 'pidieron', 'la paz'],
            sobran: ['Con', 'los legados de César'],
            explica: '«Cum» con subjuntivo une tiempo y causa. No es la preposición «con».',
          },
        ],
        mision: [
          'Traduce las cuatro construcciones.',
          'Busca un participio en ablativo, un infinitivo o un subjuntivo.',
          'Son las que aparecen una y otra vez en César.',
        ],
      },
      {
        nombre: 'En latín, hoy',
        tipo: 'clasifica',
        pide: '¿Qué quiere decir cada expresión?',
        cajas: [
          ['a', 'De ley y administración'],
          ['b', 'De ciencia y argumentos'],
          ['c', 'De la vida diaria'],
        ],
        cosas: [
          ['Habeas corpus', 'a', 'Derecho a que un juez revise tu detención.'],
          ['A priori', 'b', 'Antes de tener experiencia.'],
          ['Carpe diem', 'c', 'Aprovecha el día. Es de Horacio.'],
          ['In dubio pro reo', 'a', 'En la duda, a favor del acusado.'],
          ['Ergo', 'b', 'Por tanto.'],
          ['Sui generis', 'c', 'Muy particular, único.'],
          ['De facto', 'a', 'De hecho, aunque no por ley.'],
          ['Grosso modo', 'c', 'Más o menos. Se dice sin «a» delante.'],
          ['Ad hominem', 'b', 'Argumento que ataca a la persona.'],
        ],
        mision: [
          'Clasifica las nueve expresiones.',
          'Piensa dónde la has oído.',
          'Se escriben en cursiva o entre comillas y sin tildes.',
        ],
      },
    ],
  },
  dibujo: lamina('#fee2e2', d => {
    d.caja(26, 12, 108, 64, '#e7e5e4');
    d.caja(26, 12, 108, 5, '#a8a29e');
    d.caja(26, 71, 108, 5, '#a8a29e');
    d.texto('SPQR', 80, 46, 34, '#7f1d1d');
  }),
};
