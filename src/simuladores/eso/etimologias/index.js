import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Palabras con pasado',
  curso: '3.º y 4.º',
  texto: 'Monta palabras de hoy con piezas griegas y latinas.',
  cursos: {
    3: [
      'Buena parte de las palabras científicas se han construido con piezas griegas y latinas. Si conoces 30 raíces, entiendes cientos de palabras.',
      'Bio- es vida; geo-, tierra; -logía, estudio; -grafía, escritura o descripción.',
    ],
    4: [
      'Del latín llegaron palabras por dos caminos. Las patrimoniales cambiaron con el uso: oculum, ojo. Los cultismos entraron más tarde casi iguales: ocular.',
      'Las parejas que salen de la misma palabra se llaman dobletes: llave y clave, de clavem.',
    ],
    mas3: [['Híbridos', '«Televisión» mezcla griego (tele, lejos) y latín (visión).']],
    mas4: [
      [
        'Latinismos',
        'Usamos expresiones latinas sin traducir: currículum vítae, a priori, grosso modo, sin «a» delante.',
      ],
    ],
  },
  dibujo: lamina('#ede9fe', d => {
    [
      ['bio', 'vida', '#15803d'],
      ['geo', 'tierra', '#b45309'],
      ['tele', 'lejos', '#0369a1'],
    ].forEach(([a, b, c], i) => {
      d.caja(14, 9 + i * 25, 60, 21, c, { r: 5 });
      d.texto(a, 44, 20 + i * 25, 15, '#fff');
      d.texto(b, 116, 20 + i * 25, 15, c);
      d.linea(
        [
          [76, 19 + i * 25],
          [90, 19 + i * 25],
        ],
        '#94a3b8',
        2.5,
      );
    });
  }),
  taller: {
    pestana: 'Las piezas',
    retos: [
      {
        nombre: 'Construye la palabra',
        tipo: 'compone',
        junta: '',
        ayuda: [
          ['bio', 'vida'],
          ['termo', 'calor'],
          ['metro', 'medida'],
          ['hidro', 'agua'],
          ['fobia', 'miedo'],
          ['filo', 'amigo de'],
          ['sofía', 'sabiduría'],
          ['demo', 'pueblo'],
          ['cracia', 'gobierno'],
        ],
        mision: [
          'Forma seis palabras.',
          'Lee el significado al pie de la letra.',
          'Las piezas encajan como un juego de construcción.',
        ],
        frases: [
          { pide: 'Estudio de la vida', piezas: ['bio', 'logía'], sobran: ['geo', 'grafía'], explica: 'Biología.' },
          {
            pide: 'Aparato que mide el calor',
            piezas: ['termó', 'metro'],
            sobran: ['foto', 'hidro'],
            explica: 'Termómetro. Al juntarse aparece la tilde.',
          },
          {
            pide: 'Gobierno del pueblo',
            piezas: ['demo', 'cracia'],
            sobran: ['aristo', 'filo'],
            explica: 'Democracia.',
          },
          { pide: 'Amor a la sabiduría', piezas: ['filo', 'sofía'], sobran: ['fobia', 'logía'], explica: 'Filosofía.' },
          {
            pide: 'Animal de dos alas (los insectos)',
            piezas: ['dí', 'ptero'],
            sobran: ['poli', 'podo'],
            explica: 'Díptero: di- es dos y ptero, ala. La mosca lo es.',
          },
          {
            pide: 'Dolor de cabeza',
            piezas: ['cefal', 'algia'],
            sobran: ['cardi', 'itis'],
            explica: 'Cefalalgia; también se dice cefalea.',
          },
        ],
      },
      {
        nombre: '¿De la calle o del libro?',
        tipo: 'clasifica',
        cajas: [
          ['p', 'Patrimonial'],
          ['c', 'Cultismo'],
        ],
        mision: [
          'Separa palabras patrimoniales y cultismos.',
          'La que se parece más al latín es el cultismo.',
          'La misma palabra entró dos veces, con siglos de diferencia.',
        ],
        cosas: [
          ['ojo', 'p', 'de oculum, muy cambiada.'],
          ['ocular', 'c', 'casi igual que en latín.'],
          ['leche', 'p', 'de lactem.'],
          ['lácteo', 'c', 'mantiene «lact».'],
          ['hijo', 'p', 'de filium: la f pasó a h.'],
          ['filial', 'c', 'mantiene la f.'],
          ['noche', 'p', 'de noctem: ct pasó a ch.'],
          ['nocturno', 'c', 'mantiene «ct».'],
          ['hierro', 'p', 'de ferrum.'],
          ['férreo', 'c', 'mantiene la f.'],
        ],
      },
      {
        nombre: 'Adivina el significado',
        tipo: 'responde',
        mision: [
          'Deduce el significado sin diccionario.',
          'Parte la palabra y piensa en otras parecidas.',
          'Es la mejor herramienta para un texto de ciencias.',
        ],
        preguntas: [
          {
            p: 'Si «micro» es pequeño y «scopio», mirar, ¿qué hace un «telescopio»?',
            ops: ['Mirar de lejos', 'Mirar por dentro', 'Medir la luz'],
            explica: 'Tele- es lejos.',
          },
          {
            p: '¿Qué es un animal «omnívoro»?',
            ops: ['Come de todo', 'Come hombres', 'Come de noche'],
            explica: 'Omni- es todo y -voro, que come.',
          },
          {
            p: '¿Qué come un «ictiófago»?',
            ops: ['Peces', 'Insectos', 'Hojas'],
            explica: 'Ictio- es pez. La ictiología los estudia.',
          },
          {
            p: 'Alguien dice: «Lo expliqué a grosso modo». ¿Qué corriges?',
            ops: ['Sobra la «a»', 'Es «groso»', 'Nada'],
            explica: 'Se dice «grosso modo»: ya quiere decir «a grandes rasgos».',
          },
        ],
      },
      {
        nombre: 'Latín que sigue vivo',
        tipo: 'clasifica',
        cajas: [
          ['b', 'Bien usado'],
          ['m', 'Mal usado'],
        ],
        mision: [
          'Decide si el latinismo está bien usado.',
          'Piensa qué significa de verdad.',
          'Bien usados, ahorran palabras. Mal usados, se notan.',
        ],
        cosas: [
          ['Envía tu currículum a la empresa', 'b', 'es «carrera de la vida».'],
          ['Lo hizo motu proprio', 'b', 'por voluntad propia, sin «de».'],
          ['Ganó de motu propio', 'm', 'es «motu proprio», sin preposición y con dos erres.'],
          ['Hay superávit de agua este año', 'b', 'sobra agua.'],
          ['Pilló al ladrón in fraganti', 'b', 'viene de «in flagranti»; está admitido.'],
          ['Vive en un ultimátum piso', 'm', 'ultimátum es una última exigencia.'],
          ['El déficit es que nos sobra dinero', 'm', 'déficit es que falta.'],
          ['A priori, parece fácil', 'b', 'antes de examinarlo.'],
        ],
      },
    ],
  },
};
