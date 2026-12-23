import { lamina } from '../../../motor/dibujo.js';

const M = [
    ['ami', 'Amistad', 50],
    ['jus', 'Justicia', 50],
  ],
  fin = m =>
    meta(m)
      ? 'El problema se ha arreglado y nadie ha salido perdiendo.'
      : 'El problema sigue ahí, o alguien lo ha pasado mal.',
  meta = m => m.ami >= 70 && m.jus >= 70;

export default {
  titulo: '¿Tú qué harías?',
  curso: '5.º y 6.º',
  texto: 'Problemas de clase que se arreglan hablando, o que se enredan.',
  cursos: {
    5: [
      'Tener un conflicto no es malo: pasa cuando dos personas quieren cosas distintas. Lo importante es cómo se arregla.',
      'Ayuda decir cómo te sientes sin atacar: «Me ha molestado que…» en vez de «Eres un…».',
    ],
    6: [
      'La empatía es ponerse en el lugar de otra persona. La asertividad es decir lo que piensas con respeto, sin callarte y sin atacar.',
      'Cuando alguien sufre insultos o golpes una y otra vez, no es una broma ni un conflicto: es acoso. Hay que contarlo a una persona adulta.',
    ],
    mas6: [
      [
        'Contar no es chivarse',
        'Chivarse busca que castiguen a alguien. Contar busca que alguien deje de pasarlo mal.',
      ],
      [
        'El teléfono contra el acoso',
        'El 900 018 018 atiende todo el día, es gratis y no hace falta decir quién eres.',
      ],
    ],
  },
  dibujo: lamina('#ffedd5', d => {
    d.circulo(54, 34, 14, '#0369a1');
    d.traza('M30 80c0-34 48-34 48 0z', '#0369a1');
    d.circulo(106, 34, 14, '#d97706');
    d.traza('M82 80c0-34 48-34 48 0z', '#d97706');
    d.linea(
      [
        [72, 62],
        [88, 62],
      ],
      '#1e293b',
      5,
    );
  }),
  taller: {
    pestana: 'Ideas',
    retos: [
      {
        nombre: 'El partido',
        tipo: 'decide',
        medidores: M,
        meta,
        fin,
        mision: [
          'Arregla la discusión del partido.',
          'Busca lo que deja a todos un poco contentos.',
          'Hablar antes de enfadarse ahorra muchos problemas.',
        ],
        pasos: [
          {
            texto: 'En el recreo, dos grupos quieren el mismo campo.',
            ops: [
              ['Proponemos medio recreo cada uno', { ami: 10, jus: 20 }, 'A nadie le toca todo, pero todos juegan.'],
              ['Llegamos antes, así que es nuestro', { ami: -15, jus: -10 }, 'El otro grupo se va enfadado.'],
              ['Nos vamos sin decir nada', { ami: 0, jus: -5 }, 'Hoy no hay pelea, pero mañana pasará lo mismo.'],
            ],
          },
          {
            texto: 'Un compañero nuevo mira desde fuera.',
            ops: [
              ['Le pregunto si quiere jugar', { ami: 20, jus: 5 }, 'Sonríe y entra. Se llama Iker.'],
              ['Espero a que lo pida él', { ami: -5 }, 'Le da vergüenza y no lo pide.'],
            ],
          },
          {
            texto: 'Has hecho una falta y solo la has visto tú.',
            ops: [
              ['La digo', { jus: 20, ami: 5 }, 'Pierdes el balón, pero ganas confianza.'],
              ['Me callo', { jus: -15 }, 'El juego sigue, y tú no te quedas a gusto.'],
            ],
          },
        ],
      },
      {
        nombre: 'La broma',
        tipo: 'decide',
        medidores: M,
        meta,
        fin,
        mision: [
          'Para una broma que ha dejado de tener gracia.',
          'Fíjate en si se ríen todos.',
          'Una broma solo es broma si se ríen todos.',
        ],
        pasos: [
          {
            texto: 'Llevan toda la semana llamando «pulga» a Nora. Ella ya no se ríe.',
            ops: [
              ['Le pregunto a Nora cómo está', { ami: 20 }, 'Te dice que lo está pasando mal.'],
              ['Me río, para que no me toque a mí', { ami: -20, jus: -15 }, 'Nora te ve reír.'],
            ],
          },
          {
            texto: 'Hoy lo vuelven a hacer delante de ti.',
            ops: [
              ['Digo: «Ya vale, no tiene gracia»', { jus: 20, ami: 5 }, 'Dos compañeros te dan la razón.'],
              ['Insulto al que lo dice', { jus: -10, ami: -10 }, 'Ahora hay dos peleas.'],
              ['Miro a otro lado', { jus: -10 }, 'Siguen con la broma.'],
            ],
          },
          {
            texto: 'La cosa no para.',
            ops: [
              ['Acompaño a Nora a contárselo a la tutora', { jus: 20, ami: 15 }, 'La tutora escucha y actúa.'],
              ['Le digo a Nora que se aguante', { ami: -20, jus: -10 }, 'Nora se queda sola con el problema.'],
            ],
          },
        ],
      },
      {
        nombre: '¿Cómo lo digo?',
        tipo: 'clasifica',
        cajas: [
          ['a', 'Con respeto', 'asertivo'],
          ['g', 'Atacando', 'agresivo'],
          ['c', 'Callándose', 'pasivo'],
        ],
        mision: [
          'Clasifica las respuestas por cómo suenan.',
          'Imagina que te las dicen a ti.',
          'Con respeto y sin callarte: así te escuchan mejor.',
        ],
        cosas: [
          ['«Me molesta que cojas mis cosas sin pedirlas.»', 'a', 'cuenta el problema sin insultar.'],
          ['«¡Eres un ladrón!»', 'g', 'ataca a la persona.'],
          ['«Da igual, quédatelo.» (Y no da igual.)', 'c', 'el otro no se entera de lo que sientes.'],
          ['«No estoy de acuerdo, y te digo por qué.»', 'a', 'opina y da razones.'],
          ['«Tú cállate, que no sabes nada.»', 'g', 'no deja hablar.'],
          ['«Prefiero no jugar a eso. ¿Hacemos otra cosa?»', 'a', 'dice que no y propone algo.'],
          ['Asentir aunque no quieras', 'c', 'acabas haciendo lo que no querías.'],
        ],
      },
    ],
  },
};
