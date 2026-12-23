import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: 'El dominó de 1914',
  curso: '3.º',
  texto: 'Ordena los días en que las alianzas llevaron a la guerra.',
  cursos: {
    3: [
      'Antes de 1914, Europa estaba dividida en dos bloques. La Triple Alianza: Alemania, Austria-Hungría e Italia. La Triple Entente: Francia, Rusia y Gran Bretaña. Si atacaban a uno, los demás tenían que ayudar.',
      'El asesinato del archiduque Francisco Fernando en Sarajevo, el 28 de junio, encendió la mecha. En cinco semanas, casi toda Europa estaba en guerra.',
    ],
    mas3: [
      [
        'Las causas de fondo',
        'Rivalidad colonial, nacionalismos en los Balcanes, carrera de armamento y deseos de revancha.',
      ],
      [
        'Las consecuencias',
        'Murieron cerca de 10 millones de soldados. Cayeron cuatro imperios. El Tratado de Versalles, de 1919, castigó a Alemania con condiciones que alimentaron la siguiente guerra.',
      ],
      ['España', 'Fue neutral. Vendió a los dos bandos y los precios subieron mucho.'],
    ],
  },
  dibujo: lamina('#e2e8f0', d => {
    for (let i = 0; i < 6; i++) {
      d.ctx.save();
      d.ctx.translate(20 + i * 22, 74);
      d.ctx.rotate((5 - i) * 0.2);
      d.caja(-6, -46, 13, 46, ['#dc2626', '#d97706', '#0369a1', '#15803d', '#7c3aed', '#475569'][i], { r: 2 });
      d.circulo(0, -34, 2.2, '#fff');
      d.circulo(0, -12, 2.2, '#fff');
      d.ctx.restore();
    }
    d.caja(0, 75, 160, 4, '#475569');
  }),
  taller: {
    pestana: 'Las alianzas',
    retos: [
      {
        nombre: 'El dominó',
        tipo: 'ordena',
        pide: 'Toca los hechos del verano de 1914 en orden.',
        mision: [
          'Ordena cómo se extendió la guerra.',
          'Cada paso obliga al siguiente: mira quién es aliado de quién.',
          'De un atentado a una guerra mundial en 37 días.',
        ],
        cosas: [
          ['Asesinato en Sarajevo', '28 de junio.'],
          ['Austria-Hungría da un ultimátum a Serbia', '23 de julio.'],
          ['Austria-Hungría declara la guerra a Serbia', '28 de julio.'],
          ['Rusia moviliza su ejército', '30 de julio, para ayudar a Serbia.'],
          ['Alemania declara la guerra a Rusia', '1 de agosto.'],
          ['Alemania declara la guerra a Francia', '3 de agosto.'],
          ['Alemania invade Bélgica y entra Gran Bretaña', '4 de agosto. Bélgica era neutral.'],
        ],
      },
      {
        nombre: 'Los bandos',
        tipo: 'clasifica',
        cajas: [
          ['c', 'Imperios centrales'],
          ['a', 'Aliados'],
          ['n', 'Neutrales'],
        ],
        mision: [
          'Pon cada país en su bando durante la guerra.',
          'Italia cambió de idea en 1915.',
          'Una alianza firmada no siempre se cumple.',
        ],
        cosas: [
          ['Alemania', 'c', 'era la potencia central.'],
          ['Austria-Hungría', 'c', 'empezó la guerra con Serbia.'],
          ['Francia', 'a', 'quería recuperar Alsacia y Lorena.'],
          ['Imperio otomano', 'c', 'entró a finales de 1914.'],
          ['Italia', 'a', 'estaba en la Triple Alianza, pero entró en el otro bando.'],
          ['España', 'n', 'fue neutral toda la guerra.'],
          ['Estados Unidos', 'a', 'entró en 1917.'],
          ['Rusia', 'a', 'se retiró tras la revolución de 1917.'],
          ['Suiza', 'n', 'es neutral desde 1815.'],
        ],
      },
      {
        nombre: 'De 1914 a 1919',
        tipo: 'ordena',
        mision: [
          'Ordena la guerra y su final.',
          'La Revolución rusa ocurre durante la guerra.',
          'El armisticio se firmó a las 11 del día 11 del mes 11.',
        ],
        cosas: [
          ['Batalla del Marne', 'Septiembre de 1914. Se frena a Alemania.'],
          ['Guerra de trincheras', 'Desde finales de 1914.'],
          ['Batallas de Verdún y del Somme', '1916.'],
          ['Entra Estados Unidos', 'Abril de 1917.'],
          ['Revolución bolchevique en Rusia', 'Noviembre de 1917 en nuestro calendario.'],
          ['Armisticio', '11 de noviembre de 1918.'],
          ['Tratado de Versalles', '28 de junio de 1919.'],
        ],
      },
      {
        nombre: 'Busca la causa',
        tipo: 'responde',
        mision: [
          'Distingue la chispa de las causas de fondo.',
          '¿Habría bastado el atentado sin lo demás?',
          'Una chispa solo prende si hay pólvora.',
        ],
        preguntas: [
          {
            p: '¿Cuál fue la chispa?',
            ops: ['El atentado de Sarajevo', 'El reparto de África', 'La Revolución rusa'],
            explica: 'Fue el motivo inmediato, no la causa profunda.',
          },
          {
            p: '¿Por qué la guerra se extendió tan deprisa?',
            ops: ['Por los acuerdos de ayuda entre países', 'Por internet y la radio', 'Por las colonias de España'],
            explica: 'Las alianzas convirtieron un conflicto local en europeo.',
          },
          {
            p: '¿Por qué duró cuatro años?',
            ops: [
              'Porque las trincheras y las ametralladoras frenaban cualquier ataque',
              'Porque nadie quería luchar',
              'Porque no había soldados',
            ],
            explica: 'Defender era mucho más fácil que atacar.',
          },
        ],
      },
    ],
  },
};
