import { rect, camino } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const TUBO =
  rect(0, 0, 960, 480, '#f8fafc') +
  camino(
    'M480 10C400 10 400 100 450 108V130C350 136 300 150 300 210V470H660V210C660 150 610 136 510 130V108C560 100 560 10 480 10Z',
    '#fde2cf',
    { trazo: '#c2855a' },
  ) +
  camino('M516 74H482V230', 'none', { trazo: '#f87171', g: 14 }) +
  camino('M478 224C540 210 566 262 540 290C520 312 480 300 476 270Z', '#fb923c', { trazo: '#c2410c' }) +
  camino('M330 250C360 220 440 224 466 244C450 290 370 306 330 250Z', '#92400e') +
  camino('M560 300C590 292 610 300 616 306C600 318 570 318 556 312Z', '#facc15', { trazo: '#a16207', g: 2 }) +
  camino('M380 440V326H590V440H500', 'none', { trazo: '#a855f7', g: 20 }) +
  camino('M410 350H560M560 374H410M410 398H560M560 420H420', 'none', { trazo: '#f472b6', g: 14 });

export default {
  titulo: 'El viaje de los nutrientes',
  curso: '3.º',
  texto: 'Sigue la comida, la sangre y la orina por dentro del cuerpo.',
  cursos: {
    3: [
      'La nutrición es cosa de cuatro aparatos. El digestivo convierte la comida en nutrientes. El respiratorio toma oxígeno y expulsa dióxido de carbono. El circulatorio lo reparte todo. El excretor limpia la sangre.',
      'Los nutrientes pasan a la sangre en el intestino delgado. El oxígeno, en los alvéolos de los pulmones. La urea se filtra en los riñones.',
    ],
    mas3: [
      [
        'Doble circulación',
        'La sangre pasa dos veces por el corazón en cada vuelta: una va a los pulmones y otra, al resto del cuerpo. El lado derecho lleva sangre pobre en oxígeno, y el izquierdo, rica.',
      ],
      [
        'Mucha superficie',
        'El intestino delgado mide unos 6 metros y tiene pliegues y vellosidades. Así hay mucho sitio para absorber.',
      ],
    ],
  },
  dibujo: lamina('#fee2e2', d => {
    d.traza('M80 74C40 50 36 22 58 18C70 16 78 26 80 32C82 26 90 16 102 18C124 22 120 50 80 74Z', '#dc2626');
    d.linea(
      [
        [80, 34],
        [80, 66],
      ],
      '#fff',
      3,
    );
    d.linea(
      [
        [10, 46],
        [44, 46],
        [52, 34],
        [62, 58],
        [70, 46],
        [90, 46],
        [98, 38],
        [106, 46],
        [150, 46],
      ],
      '#1e293b',
      3,
    );
  }),
  taller: {
    pestana: 'Aparatos',
    retos: [
      {
        nombre: 'El tubo digestivo',
        tipo: 'senala',
        dibujo: TUBO,
        ayuda: [
          ['Esófago', 'tubo recto'],
          ['Hígado', 'grande y marrón'],
          ['Páncreas', 'amarillo'],
          ['Intestino delgado', 'rosa'],
          ['Intestino grueso', 'morado'],
        ],
        puntos: [
          ['Esófago', 482, 160, 'empuja la comida hacia el estómago.'],
          ['Estómago', 520, 265, 'mezcla y empieza a digerir las proteínas.'],
          ['Hígado', 390, 254, 'fabrica la bilis.'],
          ['Páncreas', 590, 306, 'vierte enzimas digestivas y fabrica insulina.'],
          ['Intestino delgado', 480, 384, 'termina la digestión y absorbe los nutrientes.'],
          ['Intestino grueso', 590, 380, 'recupera el agua.'],
        ],
        mision: [
          'Encuentra seis partes del aparato digestivo.',
          'El hígado y el páncreas ayudan, pero la comida no pasa por ellos.',
          'La digestión empieza en la boca y termina en el intestino.',
        ],
      },
      {
        nombre: 'El viaje del pan',
        tipo: 'ordena',
        mision: [
          'Ordena el camino del almidón del pan hasta un músculo.',
          'La sangre del intestino pasa antes por el hígado.',
          'La digestión rompe moléculas grandes para que puedan pasar a la sangre.',
        ],
        cosas: [
          ['Boca', 'La saliva empieza a romper el almidón.'],
          ['Esófago', 'Baja en unos segundos.'],
          ['Estómago', 'Se mezcla con jugos muy ácidos.'],
          ['Intestino delgado', 'El almidón acaba convertido en glucosa y se absorbe.'],
          ['Hígado', 'Guarda parte de la glucosa.'],
          ['Corazón', 'Impulsa la sangre a todo el cuerpo.'],
          ['Músculo', 'Usa la glucosa para moverse.'],
        ],
      },
      {
        nombre: 'Una vuelta de la sangre',
        tipo: 'ordena',
        pide: 'Empieza cuando la sangre vuelve del cuerpo.',
        mision: [
          'Sigue la sangre en una vuelta completa.',
          'Primero va a los pulmones y luego al resto del cuerpo.',
          'Las arterias salen del corazón y las venas vuelven a él.',
        ],
        cosas: [
          ['Vena cava', 'Trae sangre pobre en oxígeno.'],
          ['Aurícula derecha', 'La recibe.'],
          ['Ventrículo derecho', 'La empuja hacia los pulmones.'],
          ['Arteria pulmonar', 'Es una arteria con sangre pobre en oxígeno.'],
          ['Pulmones', 'La sangre toma oxígeno y suelta dióxido de carbono.'],
          ['Aurícula izquierda', 'Recibe la sangre ya oxigenada.'],
          ['Ventrículo izquierdo', 'Es el que tiene la pared más gruesa.'],
          ['Arteria aorta', 'La lleva a todo el cuerpo.'],
        ],
      },
      {
        nombre: '¿Quién lo hace?',
        tipo: 'clasifica',
        cajas: [
          ['d', 'Digestivo'],
          ['r', 'Respiratorio'],
          ['c', 'Circulatorio'],
          ['e', 'Excretor'],
        ],
        mision: [
          'Reparte ocho piezas entre los cuatro aparatos.',
          'Piensa por dónde pasan la comida, el aire, la sangre y la orina.',
          'Si falla uno, los otros tres lo notan.',
        ],
        cosas: [
          ['Alvéolos', 'r', 'ahí se intercambian los gases.'],
          ['Nefronas', 'e', 'son los filtros del riñón.'],
          ['Capilares', 'c', 'son los vasos más finos.'],
          ['Vellosidades', 'd', 'aumentan la superficie del intestino.'],
          ['Tráquea', 'r', 'lleva el aire a los bronquios.'],
          ['Uréteres', 'e', 'llevan la orina a la vejiga.'],
          ['Vesícula biliar', 'd', 'guarda la bilis.'],
          ['Glóbulos rojos', 'c', 'transportan el oxígeno.'],
        ],
      },
    ],
  },
};
