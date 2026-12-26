import { lamina } from '../../../motor/dibujo.js';

export default {
  titulo: '¿En qué trabaja?',
  curso: '1.º a 3.º',
  texto: 'Descubre qué hace cada persona y cuántas hacen falta para tener una barra de pan.',
  cursos: {
    1: [
      'Las personas trabajan para ganar dinero y para ayudar a las demás. Una médica cura, un cocinero hace la comida y una maestra enseña.',
      'Todos los trabajos hacen falta. Y los puede hacer cualquier persona, sea chico o chica.',
    ],
    2: [
      'Cada trabajo necesita sus herramientas: el fontanero usa una llave inglesa y la fotógrafa, una cámara.',
      'Las tareas de casa, como cocinar, limpiar o cuidar, también son trabajo, aunque no se cobren. Se reparten entre todos.',
    ],
    3: [
      'Hay tres grandes grupos de trabajos. Unos sacan cosas de la naturaleza: agricultura, ganadería, pesca y minería. Otros las transforman: fábricas, talleres y obras. Y otros dan un servicio: tiendas, hospitales, escuelas y transportes.',
      'Casi nada llega a tu casa gracias a una sola persona: es una cadena.',
    ],
    mas3: [
      [
        'Los tres sectores',
        'Los mayores los llaman sector primario, secundario y terciario. Primero, segundo y tercero: naturaleza, fábrica y servicio.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    [
      ['#dc2626', 26],
      ['#facc15', 80],
      ['#fff', 134],
    ].forEach(([c, x], i) => {
      d.traza(
        `M${x - 22} 90V76Q${x - 22} 60 ${x} 60Q${x + 22} 60 ${x + 22} 76V90Z`,
        ['#b91c1c', '#ea580c', '#e2e8f0'][i],
      );
      d.circulo(x, 44, 15, '#fcd9b6');
      if (i < 2) {
        d.traza(`M${x - 17} 40Q${x - 16} 22 ${x} 22Q${x + 16} 22 ${x + 17} 40Z`, c);
        d.caja(x - 21, 38, 42, 5, c, { r: 2 });
      } else {
        d.caja(x - 13, 24, 26, 10, c);
        for (const k of [-10, 0, 10]) d.circulo(x + k, 21, 8, c);
      }
      d.circulo(x - 5, 46, 1.8, '#1e293b');
      d.circulo(x + 5, 46, 1.8, '#1e293b');
    });
  }),
  taller: {
    pestana: 'Trabajos',
    retos: [
      {
        nombre: '¿Quién te ayuda?',
        tipo: 'responde',
        pide: 'Lee lo que pasa y elige a quién llamas.',
        preguntas: [
          {
            p: 'Sale agua de una tubería.',
            ops: ['A un fontanero', 'A una pintora', 'A un cartero'],
            explica: 'Arregla tuberías y grifos.',
          },
          {
            p: 'A tu gato le duele la pata.',
            ops: ['A una veterinaria', 'A un dentista', 'A una mecánica'],
            explica: 'Cura animales.',
          },
          {
            p: 'El coche no arranca.',
            ops: ['A una mecánica', 'A un jardinero', 'A una panadera'],
            explica: 'Arregla coches y motos.',
          },
          {
            p: 'Hay fuego en un edificio.',
            ops: ['A los bomberos', 'A los músicos', 'A los albañiles'],
            explica: 'Apagan incendios y rescatan a personas. En España se llama al 112.',
          },
          {
            p: 'Quieres un libro prestado.',
            ops: ['Al bibliotecario', 'A la conductora', 'Al pescador'],
            explica: 'Te ayuda a buscarlo y apunta cuándo lo devuelves.',
          },
        ],
        mision: [
          'Encuentra a la persona que ayuda en cinco casos.',
          'Piensa qué sabe hacer cada una.',
          'Nos necesitamos unos a otros todos los días.',
        ],
      },
      {
        nombre: 'Del campo a tu mesa',
        tipo: 'ordena',
        pide: '¿Cómo llega el pan a tu casa? Toca los pasos en orden.',
        cosas: [
          ['La agricultora siembra el trigo', 'En otoño.'],
          ['El trigo crece y se cosecha', 'En verano.'],
          ['En el molino lo hacen harina', 'Muelen los granos.'],
          ['El panadero amasa y hornea', 'Se levanta muy temprano.'],
          ['La repartidora lleva el pan a la tienda', 'En una furgoneta.'],
          ['Tú compras una barra', '¡Todavía está caliente!'],
        ],
        mision: [
          'Ordena el viaje del pan.',
          'Primero hay que tener trigo. Con la harina se hace la masa.',
          'Al menos cinco personas han trabajado para tu bocadillo.',
        ],
      },
      {
        nombre: 'Cada uno con lo suyo',
        tipo: 'clasifica',
        pide: '¿Quién usa cada herramienta?',
        cajas: [
          ['c', 'Cocinera'],
          ['a', 'Albañil'],
          ['m', 'Médico'],
          ['p', 'Peluquera'],
        ],
        cosas: [
          ['Sartén', 'c', 'para freír.'],
          ['Horno', 'c', 'para asar y hacer pasteles.'],
          ['Ladrillos', 'a', 'para levantar paredes.'],
          ['Casco', 'a', 'para protegerse la cabeza en la obra.'],
          ['Termómetro', 'm', 'para saber si tienes fiebre.'],
          ['Vendas', 'm', 'para tapar una herida.'],
          ['Secador', 'p', 'para secar el pelo.'],
          ['Peine', 'p', 'para peinar.'],
        ],
        mision: [
          'Reparte ocho cosas entre cuatro trabajos.',
          'Hay dos para cada persona.',
          'Con la herramienta adecuada se trabaja mejor y sin hacerse daño.',
        ],
      },
      {
        nombre: 'Naturaleza, fábrica o servicio',
        tipo: 'clasifica',
        pide: '¿De dónde sale lo que hace cada uno?',
        cajas: [
          ['n', 'Lo saca de la naturaleza'],
          ['f', 'Lo fabrica o lo construye'],
          ['s', 'Da un servicio'],
        ],
        ayuda: [
          ['Naturaleza', 'campo, animales, mar, minas'],
          ['Fábrica', 'transforma unas cosas en otras'],
          ['Servicio', 'ayuda, vende, enseña o transporta'],
        ],
        cosas: [
          ['Pescadora', 'n', 'saca peces del mar.'],
          ['Pastor', 'n', 'cuida ovejas y da leche y lana.'],
          ['Minera', 'n', 'saca minerales de la tierra.'],
          ['Carpintero', 'f', 'convierte la madera en muebles.'],
          ['Trabajadora de una fábrica de zapatos', 'f', 'convierte el cuero en zapatos.'],
          ['Albañil', 'f', 'construye casas.'],
          ['Conductor de autobús', 's', 'lleva a la gente.'],
          ['Maestra', 's', 'enseña.'],
          ['Vendedor de una frutería', 's', 'vende lo que otros han cultivado.'],
        ],
        mision: [
          'Clasifica nueve trabajos.',
          '¿Saca algo, hace algo o ayuda a alguien?',
          'La lana del pastor va a la fábrica, y el jersey, a la tienda.',
        ],
      },
    ],
  },
};
