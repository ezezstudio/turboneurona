import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'Isomería y polímeros',
  curso: '2.º',
  texto: 'Distingue isómeros y reconoce reacciones orgánicas.',
  cursos: {
    2: [
      'Dos isómeros tienen la misma fórmula molecular y distinta estructura. Los estructurales pueden ser de cadena, de posición o de función. Los espaciales tienen los mismos enlaces, pero otra disposición: cis-trans u ópticos.',
      'Hay isomería cis-trans si un doble enlace tiene dos grupos distintos en cada carbono. Hay isomería óptica si un carbono está unido a cuatro grupos diferentes: es un carbono quiral, y la molécula y su imagen en el espejo no se pueden superponer.',
      'Las reacciones orgánicas más comunes son de sustitución, adición, eliminación, condensación y oxidación. Un polímero es una cadena de monómeros: por adición, como el polietileno, o por condensación, como el nailon.',
    ],
    mas2: [
      [
        'El espejo importa',
        'Una forma de la talidomida quitaba las náuseas y la otra causaba malformaciones. Además, en el cuerpo se transforman una en otra.',
      ],
      [
        'Plásticos',
        'El PET de las botellas es un poliéster. El PVC viene del cloroetileno. La celulosa, el almidón y las proteínas son polímeros naturales.',
      ],
    ],
  },
  taller: {
    retos: [
      {
        nombre: 'Tipos de isomería',
        tipo: 'clasifica',
        pide: 'Las dos moléculas de cada pareja tienen la misma fórmula. ¿Qué las diferencia?',
        cajas: [
          ['ca', 'De cadena'],
          ['po', 'De posición'],
          ['fu', 'De función'],
          ['es', 'Espacial'],
        ],
        cosas: [
          ['Butano y metilpropano', 'ca', 'Una es recta y la otra tiene una rama.'],
          ['Propan-1-ol y propan-2-ol', 'po', 'El mismo grupo en otro carbono.'],
          ['Etanol y metoximetano (dimetil éter)', 'fu', 'Un alcohol y un éter: C₂H₆O.'],
          ['cis-But-2-eno y trans-but-2-eno', 'es', 'Los mismos enlaces, a un lado u otro del doble enlace.'],
          ['Propanal y propanona', 'fu', 'Un aldehído y una cetona: C₃H₆O.'],
          ['But-1-eno y but-2-eno', 'po', 'Cambia el sitio del doble enlace.'],
          ['Pentano y 2-metilbutano', 'ca', 'Cambia el esqueleto de carbonos.'],
          ['L-alanina y D-alanina', 'es', 'Son imágenes en el espejo.'],
          ['Ácido propanoico y etanoato de metilo', 'fu', 'Un ácido y un éster: C₃H₆O₂.'],
        ],
        mision: [
          'Clasifica las nueve parejas.',
          'Mira primero si tienen el mismo grupo funcional. Después, la cadena. Por último, la posición.',
          'Misma fórmula, propiedades distintas.',
        ],
      },
      {
        nombre: 'Tipos de reacción',
        tipo: 'clasifica',
        cajas: [
          ['su', 'Sustitución', 'un átomo por otro'],
          ['ad', 'Adición', 'se abre un enlace múltiple'],
          ['el', 'Eliminación', 'aparece un enlace múltiple'],
          ['co', 'Condensación', 'se unen y sueltan agua'],
          ['ox', 'Oxidación'],
        ],
        cosas: [
          ['CH₄ + Cl₂ → CH₃Cl + HCl', 'su', 'Un cloro ocupa el sitio de un hidrógeno.'],
          ['CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br', 'ad', 'El doble enlace desaparece.'],
          ['CH₃–CH₂OH → CH₂=CH₂ + H₂O', 'el', 'Se va una molécula de agua y queda un doble enlace.'],
          ['CH₃COOH + CH₃OH → CH₃COOCH₃ + H₂O', 'co', 'Es una esterificación.'],
          ['CH₃–CH₂OH → CH₃–CHO → CH₃–COOH', 'ox', 'El vino que se vuelve vinagre.'],
          ['CH₂=CH₂ + H₂ → CH₃–CH₃', 'ad', 'Así se endurecen las grasas vegetales.'],
          ['CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'ox', 'Una combustión es una oxidación completa.'],
          ['CH₃–CHBr–CH₃ + KOH → CH₂=CH–CH₃ + KBr + H₂O', 'el', 'Sale HBr y aparece el doble enlace.'],
        ],
        mision: [
          'Clasifica las ocho reacciones.',
          'Cuenta los dobles enlaces antes y después.',
          'La adición y la eliminación son opuestas.',
        ],
      },
      {
        nombre: 'Quiral o no',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Cuál de estas moléculas tiene un carbono quiral?',
            ops: ['CH₃–CHOH–CH₂–CH₃', 'CH₃–CHOH–CH₃', 'CH₃–CH₂–CH₂OH'],
            explica: 'El butan-2-ol: ese carbono se une a H, OH, CH₃ y CH₂CH₃, cuatro grupos distintos.',
          },
          {
            p: '¿Cuál presenta isomería cis-trans?',
            ops: ['CH₃–CH=CH–CH₃', 'CH₂=CH–CH₃', '(CH₃)₂C=CH₂'],
            explica: 'Cada carbono del doble enlace necesita dos grupos distintos.',
          },
          { p: '¿Cuántos isómeros tiene el C₄H₁₀?', ops: ['Dos', 'Uno', 'Cuatro'], explica: 'Butano y metilpropano.' },
          {
            p: '¿Cómo se distinguen dos isómeros ópticos en el laboratorio?',
            ops: [
              'Giran la luz polarizada en sentidos opuestos',
              'Tienen distinta masa',
              'Hierven a temperaturas distintas',
            ],
            explica: 'Casi todas sus demás propiedades físicas son iguales.',
          },
        ],
        mision: [
          'Contesta a las cuatro sin fallos pendientes.',
          'Escribe los cuatro grupos de cada carbono.',
          'Ya sabes encontrar un carbono quiral.',
        ],
      },
      {
        nombre: 'Polímeros',
        tipo: 'clasifica',
        pide: '¿Cómo se forma cada uno?',
        cajas: [
          ['ad', 'Por adición', 'se abren dobles enlaces y no sobra nada'],
          ['co', 'Por condensación', 'se suelta agua u otra molécula pequeña'],
        ],
        cosas: [
          ['Polietileno, de las bolsas', 'ad', 'Viene del eteno, CH₂=CH₂.'],
          ['Nailon', 'co', 'Una diamina y un diácido.'],
          ['PVC, de las tuberías', 'ad', 'Viene del cloroeteno.'],
          ['PET, de las botellas', 'co', 'Es un poliéster.'],
          ['Teflón, de las sartenes', 'ad', 'Viene del tetrafluoroeteno.'],
          ['Proteínas', 'co', 'Los aminoácidos se unen soltando agua.'],
          ['Poliestireno, del corcho blanco', 'ad', 'Viene del estireno.'],
          ['Celulosa', 'co', 'Es una cadena de glucosas.'],
        ],
        mision: [
          'Separa los ocho.',
          'Si el monómero tiene un doble enlace C=C, casi siempre es por adición.',
          'Ese origen influye en cómo se recicla cada plástico.',
        ],
      },
    ],
  },
  dibujo: lamina('#e0f2fe', d => {
    [
      [34, 60],
      [58, 46],
      [82, 60],
      [106, 46],
    ].forEach(([x, y], i, l) => {
      if (i) d.segmento(l[i - 1][0], l[i - 1][1], x, y, '#0f172a', 4);
    });
    d.segmento(82, 60, 82, 80, '#0f172a', 4);
    [
      [34, 60],
      [58, 46],
      [82, 60],
      [106, 46],
      [82, 80],
    ].forEach(([x, y]) => d.circulo(x, y, 8, '#475569'));
    d.circulo(128, 58, 7, '#dc2626');
    d.segmento(112, 50, 122, 55, '#0f172a', 4);
  }),
};
