import { lamina } from '../../../motor/dibujo.js';

const M = [
  ['pue', 'Apoyo del pueblo', 55],
  ['eje', 'Ejército', 50],
  ['ali', 'Países aliados', 50],
];
const OK = m => m.pue >= 50 && m.eje >= 35 && m.ali >= 30;

export default {
  titulo: 'Rusia, 1917',
  curso: '4.º',
  texto: 'Dos revoluciones en un año: decide, ordena y lee lo que pedía cada uno.',
  cursos: {
    4: [
      'En 1917 Rusia llevaba casi tres años en la Primera Guerra Mundial, con millones de muertos y heridos, hambre en las ciudades y campesinos sin tierra. En marzo cayó el zar Nicolás II.',
      'Durante ocho meses hubo dos poderes: el Gobierno provisional, que seguía en la guerra, y los sóviets, asambleas de obreros, soldados y campesinos. En noviembre los bolcheviques de Lenin tomaron el poder.',
      'Los bolcheviques firmaron la paz, repartieron la tierra y ganaron una guerra civil. También cerraron la Asamblea elegida en las urnas y prohibieron los demás partidos. En 1922 nació la URSS.',
    ],
    mas4: [
      [
        '¿Febrero o marzo?',
        'Rusia usaba el calendario juliano, que iba trece días por detrás. La revolución «de febrero» fue en marzo y la «de octubre», en noviembre.',
      ],
      [
        'Bolcheviques y mencheviques',
        'Los dos eran marxistas. Los mencheviques querían pasar antes por una democracia parlamentaria; los bolcheviques, tomar el poder cuanto antes.',
      ],
      [
        'Consecuencias fuera',
        'En muchos países la clase trabajadora tomó esperanza y otra parte de la sociedad tuvo miedo. Las dos cosas marcaron los años veinte y treinta.',
      ],
    ],
  },
  dibujo: lamina('#fecaca', d => {
    d.caja(0, 70, 160, 20, '#e2e8f0');
    d.segmento(64, 82, 64, 10, '#78350f', 4);
    d.traza('M64 10Q88 0 108 12Q126 22 142 12V46Q126 56 108 46Q88 34 64 44Z', '#dc2626');
    for (let i = 0; i < 9; i++) {
      d.circulo(12 + i * 17, 70, 6, '#44403c');
      d.caja(5 + i * 17, 76, 14, 14, '#57534e', { r: 4 });
    }
  }),
  taller: {
    pestana: 'Rusia',
    retos: [
      {
        nombre: 'Gobierno provisional',
        tipo: 'decide',
        pide: 'Es marzo de 1917 y el zar ha caído. Tienes que llegar a las elecciones.',
        medidores: M,
        meta: OK,
        texto:
          'Es un juego de «¿y si…?». El Gobierno de verdad eligió casi siempre lo contrario, y cayó. Los números son inventados.',
        fin: m =>
          OK(m)
            ? 'Llegas a las elecciones de la Asamblea. En la historia real, el Gobierno cayó antes.'
            : m.pue < 50
              ? 'Los sóviets ya no te escuchan. Los bolcheviques ocupan los puentes de la ciudad.'
              : m.eje < 35
                ? 'Los soldados abandonan el frente en masa.'
                : 'Los aliados te cortan los préstamos.',
        pasos: [
          {
            texto: 'Francia y el Reino Unido piden que sigas en la guerra.',
            ops: [
              [
                'Lanzo una gran ofensiva',
                { ali: 20, eje: -25, pue: -20 },
                'Es lo que se hizo en julio. Fracasó y miles de soldados desertaron.',
              ],
              [
                'Me limito a defender',
                { ali: -10, eje: 5, pue: 5 },
                'Nadie queda contento del todo, pero el frente aguanta.',
              ],
              [
                'Pido la paz enseguida',
                { ali: -30, eje: -5, pue: 20 },
                'El pueblo respira. Los aliados, que te prestan dinero, se enfadan.',
              ],
            ],
          },
          {
            texto: 'Los campesinos ocupan las fincas de los nobles.',
            ops: [
              [
                'Reparto la tierra ya',
                { pue: 25, eje: -10 },
                'Muchos soldados son campesinos y se van a casa a por su parte.',
              ],
              ['Que esperen a las elecciones', { pue: -20 }, 'Fue la respuesta real. El campo dejó de esperar.'],
            ],
          },
          {
            texto: 'En la ciudad falta el pan y hay huelgas.',
            ops: [
              [
                'Negocio con el sóviet el reparto de comida',
                { pue: 15, ali: -5 },
                'Compartes el poder y las colas se acortan.',
              ],
              [
                'Envío a los soldados contra la huelga',
                { pue: -25, eje: -10 },
                'Algunos se niegan a disparar, como en marzo.',
              ],
            ],
          },
          {
            texto: 'El general Kornílov marcha hacia la capital con sus tropas.',
            ops: [
              [
                'Armo a los obreros para pararlo',
                { pue: 10, eje: -15 },
                'Funciona. Pero las armas no vuelven, y muchos son bolcheviques.',
              ],
              ['Pacto con él', { pue: -30, eje: 10 }, 'Parece que vuelve lo de antes, y la calle se levanta.'],
              [
                'Pido ayuda a los ferroviarios',
                { pue: 5, eje: -5 },
                'Desvían los trenes y las tropas no llegan. También pasó así.',
              ],
            ],
          },
        ],
        mision: [
          'Llega a las elecciones con Pueblo en 50, Ejército en 35 y Aliados en 30.',
          '«Paz, pan y tierra» era lo que pedía la calle.',
          'El Gobierno provisional aplazó las tres cosas, y eso le costó el poder.',
        ],
      },
      {
        nombre: 'De zar a sóviet',
        tipo: 'ordena',
        pide: 'Toca los hechos en orden.',
        ayuda: [['Fechas', 'según nuestro calendario']],
        cosas: [
          ['Domingo Sangriento', 'Enero de 1905. El ejército dispara a una manifestación pacífica.'],
          ['Rusia entra en la Primera Guerra Mundial', 'Agosto de 1914.'],
          ['Revolución de febrero', 'Marzo de 1917. Abdica Nicolás II.'],
          ['Lenin vuelve del exilio', 'Abril de 1917. Pide todo el poder para los sóviets.'],
          ['Revolución de octubre', '7 de noviembre de 1917. Los bolcheviques toman el poder.'],
          ['Paz de Brest-Litovsk', 'Marzo de 1918. Rusia pierde mucho territorio.'],
          ['Nace la URSS', 'Diciembre de 1922, tras la guerra civil.'],
          ['Muere Lenin', 'Enero de 1924. Empieza la lucha por sucederlo.'],
        ],
        mision: [
          'Ordena veinte años de historia de Rusia.',
          'Febrero va antes que octubre, y Lenin volvió entre las dos.',
          'De la primera protesta a la muerte de Lenin.',
        ],
      },
      {
        nombre: '¿Quién lo pide?',
        tipo: 'clasifica',
        pide: '¿Quién diría cada frase en 1917?',
        cajas: [
          ['z', 'Partidarios del zar'],
          ['p', 'Gobierno provisional'],
          ['b', 'Bolcheviques'],
        ],
        ayuda: [
          ['El zar', 'poder absoluto, por voluntad de Dios'],
          ['Provisional', 'elecciones y seguir en la guerra'],
          ['Bolcheviques', 'paz ya y todo el poder a los sóviets'],
        ],
        cosas: [
          ['«Rusia necesita un solo jefe, elegido por Dios».', 'z', 'es la idea de la autocracia.'],
          ['«El Parlamento no debe mandar más que el monarca».', 'z', 'Nicolás II disolvió varias veces la Duma.'],
          ['«Cumpliremos con nuestros aliados hasta la victoria».', 'p', 'seguir en la guerra fue su gran error.'],
          ['«La tierra se repartirá cuando haya una Asamblea».', 'p', 'aplazaba las reformas hasta las elecciones.'],
          [
            '«Habrá libertad de prensa y voto para todos».',
            'p',
            'aprobó derechos nuevos en pocas semanas, también el voto de las mujeres.',
          ],
          ['«¡Todo el poder para los sóviets!».', 'b', 'era su lema desde abril.'],
          [
            '«Las fábricas, para quienes trabajan en ellas».',
            'b',
            'querían acabar con la propiedad privada de las empresas.',
          ],
          ['«Paz inmediata, aunque perdamos tierras».', 'b', 'la firmaron en Brest-Litovsk.'],
        ],
        mision: [
          'Pon cada frase en boca de quien la diría.',
          'Fíjate en la guerra: ¿seguir o parar?',
          'Tres proyectos de país en el mismo año.',
        ],
      },
      {
        nombre: 'Causa y consecuencia',
        tipo: 'responde',
        preguntas: [
          {
            p: '¿Por qué se llama «de febrero» a una revolución de marzo?',
            ops: ['Rusia usaba otro calendario', 'Se tardó un mes en saberlo', 'Se empezó a preparar en febrero'],
            explica: 'El calendario juliano iba trece días por detrás del nuestro.',
          },
          {
            p: '¿Qué pasó con la Asamblea Constituyente elegida en noviembre de 1917?',
            ops: [
              'Los bolcheviques, sin mayoría en ella, la cerraron',
              'Eligió presidente a Lenin',
              'Devolvió el trono al zar',
            ],
            explica: 'Se reunió un solo día, en enero de 1918.',
          },
          {
            p: '¿Quiénes se enfrentaron en la guerra civil?',
            ops: ['El Ejército Rojo y los Blancos', 'Rusia y Alemania', 'Los sóviets y los bolcheviques'],
            explica: 'Los Blancos eran grupos muy distintos entre sí, unidos por estar en contra de los bolcheviques.',
          },
          {
            p: '¿Qué era la NEP, de 1921?',
            ops: [
              'Permitir otra vez algo de comercio y pequeñas empresas',
              'Una alianza militar',
              'El reparto de la tierra a los nobles',
            ],
            explica: 'La economía estaba hundida después de la guerra, y Lenin dio un paso atrás.',
          },
        ],
        mision: [
          'Contesta a cuatro preguntas sobre las causas y los efectos.',
          'Repasa la explicación si te atascas.',
          'Entender una revolución es entender por qué la gente dejó de obedecer.',
        ],
      },
    ],
  },
};
