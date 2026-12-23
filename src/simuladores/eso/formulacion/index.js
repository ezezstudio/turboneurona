import { cartel } from '../../../motor/dibujo.js';

const f = (pide, piezas, explica, sobran) => ({ pide, piezas, explica, sobran });

export default {
  titulo: 'Fórmulas y nombres',
  curso: '3.º y 4.º',
  texto: 'Monta fórmulas con sus valencias y ponles nombre.',
  cursos: {
    3: [
      'Una fórmula dice qué elementos hay y en qué proporción. En un compuesto de dos elementos, el menos electronegativo se escribe a la izquierda y se nombra al final: NaCl es cloruro de sodio.',
      'Los prefijos dicen cuántos átomos hay: mono, di, tri, tetra, penta. CO₂ es dióxido de carbono.',
    ],
    4: [
      'Si un metal tiene varios números de oxidación, se indica con números romanos: FeCl₃ es cloruro de hierro(III). La suma de los números de oxidación de un compuesto es cero.',
      'Los hidróxidos llevan el grupo OH. Los oxoácidos llevan hidrógeno, un no metal y oxígeno, como H₂SO₄.',
    ],
    mas3: [['Nombres de siempre', 'Agua, amoniaco y metano se aceptan como nombres propios de H₂O, NH₃ y CH₄.']],
    mas4: [
      [
        'Intercambiar valencias',
        'El aluminio es +3 y el oxígeno, −2. Para que la suma sea cero hacen falta dos aluminios y tres oxígenos: Al₂O₃.',
      ],
    ],
  },
  dibujo: cartel('#e0f2fe', [['H₂SO₄', '#0369a1'], 'ácido sulfúrico']),
  taller: {
    pestana: 'Reglas',
    retos: [
      {
        nombre: 'Compuestos de dos',
        tipo: 'compone',
        junta: '',
        pide: 'Toca los símbolos en orden.',
        ayuda: [
          ['Na, K, Li', '+1'],
          ['Ca, Mg', '+2'],
          ['Al', '+3'],
          ['Cl, F', '−1'],
          ['O, S', '−2'],
        ],
        mision: [
          'Escribe cinco fórmulas de dos elementos.',
          'La suma de las cargas tiene que ser cero.',
          'El metal va delante.',
        ],
        frases: [
          f('Cloruro de sodio', ['Na', 'Cl'], '+1 y −1: uno de cada.', ['₂']),
          f('Óxido de calcio', ['Ca', 'O'], '+2 y −2: uno de cada.', ['₂']),
          f('Cloruro de magnesio', ['Mg', 'Cl₂'], '+2 pide dos −1.', ['Cl']),
          f('Óxido de aluminio', ['Al₂', 'O₃'], '2 × 3 = 3 × 2.', ['Al', 'O']),
          f('Trióxido de azufre', ['S', 'O₃'], '«Tri» son tres.', ['O₂', 'S₃']),
        ],
      },
      {
        nombre: 'Ponles nombre',
        tipo: 'responde',
        ayuda: [
          ['-uro', 'cloruro, sulfuro'],
          ['(II), (III)', 'número de oxidación del metal'],
        ],
        mision: [
          'Nombra seis compuestos.',
          'Calcula el número del metal para que la suma sea cero.',
          'Nombre y fórmula dicen lo mismo de dos maneras.',
        ],
        preguntas: [
          {
            p: 'FeCl₃',
            ops: ['Cloruro de hierro(III)', 'Cloruro de hierro(II)', 'Hierruro de cloro'],
            explica: 'Tres cloros de −1: el hierro es +3.',
          },
          {
            p: 'CO',
            ops: ['Monóxido de carbono', 'Dióxido de carbono', 'Carburo de oxígeno'],
            explica: 'Un solo oxígeno.',
          },
          {
            p: 'K₂S',
            ops: ['Sulfuro de potasio', 'Azufre de potasio', 'Potasiuro de azufre'],
            explica: 'El azufre pasa a sulfuro.',
          },
          {
            p: 'CuO',
            ops: ['Óxido de cobre(II)', 'Óxido de cobre(I)', 'Peróxido de cobre'],
            explica: 'El oxígeno es −2; el cobre, +2.',
          },
          {
            p: 'N₂O₅',
            ops: ['Pentaóxido de dinitrógeno', 'Óxido de nitrógeno(II)', 'Dióxido de pentanitrógeno'],
            explica: 'Dos de nitrógeno y cinco de oxígeno.',
          },
          {
            p: 'HCl disuelto en agua',
            ops: ['Ácido clorhídrico', 'Ácido clórico', 'Cloruro de agua'],
            explica: 'Sin disolver se llama cloruro de hidrógeno.',
          },
        ],
      },
      {
        nombre: 'Con tres elementos',
        tipo: 'compone',
        junta: '',
        pide: 'Toca las piezas en orden.',
        ayuda: [
          ['OH', '−1'],
          ['NO₃', '−1'],
          ['SO₄', '−2'],
          ['CO₃', '−2'],
        ],
        mision: [
          'Escribe hidróxidos, ácidos y sales.',
          'Trata cada grupo como una sola pieza con su carga.',
          'El paréntesis se usa si el grupo se repite.',
        ],
        frases: [
          f('Hidróxido de sodio', ['Na', 'OH'], 'Es la sosa cáustica.', ['(OH)₂']),
          f('Hidróxido de calcio', ['Ca', '(OH)₂'], '+2 pide dos OH. Es la cal apagada.', ['OH']),
          f('Ácido sulfúrico', ['H₂', 'S', 'O₄'], 'Dos H de +1 compensan el −2 del sulfato.', ['H', 'O₃']),
          f('Ácido nítrico', ['H', 'N', 'O₃'], 'Un H compensa el −1 del nitrato.', ['H₂', 'O₂']),
          f('Carbonato de calcio', ['Ca', 'CO₃'], 'Es el mármol, la caliza y la cáscara de huevo.', ['(CO₃)₂']),
        ],
      },
      {
        nombre: 'Familias',
        tipo: 'clasifica',
        cajas: [
          ['o', 'Óxido'],
          ['h', 'Hidróxido'],
          ['a', 'Ácido'],
          ['s', 'Sal'],
        ],
        mision: [
          'Clasifica ocho compuestos por su fórmula.',
          'Busca el grupo OH, el H de delante o el metal con un no metal.',
          'La familia ya anuncia cómo se comporta la sustancia.',
        ],
        cosas: [
          ['MgO', 'o', 'un elemento con oxígeno.'],
          ['HNO₃', 'a', 'empieza por H y lleva oxígeno.'],
          ['KBr', 's', 'metal y no metal.'],
          ['Al(OH)₃', 'h', 'lleva el grupo OH.'],
          ['CO₂', 'o', 'también hay óxidos de no metales.'],
          ['CuSO₄', 's', 'viene del ácido sulfúrico.'],
          ['HF', 'a', 'disuelto en agua, es ácido fluorhídrico.'],
          ['Fe(OH)₂', 'h', 'hidróxido de hierro(II).'],
        ],
      },
    ],
  },
};
