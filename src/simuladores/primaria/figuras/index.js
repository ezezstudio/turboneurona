import { TINTA, elipse, poli } from '../../../motor/trazos.js';
import { lamina } from '../../../motor/dibujo.js';

const reg = (n, x, y, r, c, g = 0) =>
  poli(
    Array.from({ length: n }, (_, i) => {
      const a = (((i / n) * 360 + g) * Math.PI) / 180;
      return [x + r * Math.sin(a), y - r * Math.cos(a)];
    }),
    c,
    { trazo: TINTA, g: 4 },
  );

export default {
  titulo: 'Figuras planas',
  curso: '1.º a 3.º',
  texto: 'Cuenta lados y vértices, y pon cada figura en su sitio.',
  cursos: {
    1: [
      'Las figuras planas tienen lados y esquinas. El triángulo tiene 3 lados, y el cuadrado, 4 iguales.',
      'El círculo es redondo: no tiene esquinas.',
    ],
    2: [
      'Las esquinas se llaman vértices. Una figura cerrada con lados rectos tiene los mismos lados que vértices.',
      'El rectángulo tiene 4 lados, iguales de dos en dos.',
    ],
    3: [
      'Una figura cerrada de lados rectos se llama polígono. Con 5 lados es un pentágono; con 6, un hexágono; con 8, un octógono.',
      'El círculo no es un polígono, porque su borde es curvo.',
    ],
    mas3: [
      [
        'Aunque esté girado',
        'Un cuadrado apoyado en una esquina sigue siendo un cuadrado: sus lados y sus esquinas no han cambiado.',
      ],
    ],
  },
  dibujo: lamina('#fef3c7', d => {
    d.figura(
      [
        [20, 70],
        [48, 20],
        [76, 70],
      ],
      '#0369a1',
    );
    d.caja(66, 40, 34, 34, '#d97706');
    d.circulo(122, 46, 22, '#15803d');
  }),
  taller: {
    pestana: 'Figuras',
    retos: [
      {
        nombre: 'Cuenta los lados',
        tipo: 'responde',
        alto: 260,
        ayuda: [
          ['Triángulo', '3 lados'],
          ['Cuadrado y rectángulo', '4 lados'],
          ['Pentágono', '5 lados'],
          ['Hexágono', '6 lados'],
        ],
        mision: [
          'Reconoce cinco figuras contando sus lados.',
          'Pasa el dedo por el borde y cuenta los lados.',
          'El nombre de una figura depende de cuántos lados tiene.',
        ],
        preguntas: [
          {
            dibujo: reg(3, 480, 145, 110, '#7dd3fc'),
            p: '¿Qué figura es?',
            ops: ['Triángulo', 'Cuadrado', 'Círculo'],
            explica: 'Tiene 3 lados.',
          },
          {
            dibujo: reg(4, 480, 130, 115, '#fdba74', 0),
            p: '¿Y esta?',
            ops: ['Cuadrado', 'Triángulo', 'Pentágono'],
            explica: 'Está de pie sobre una esquina, pero tiene 4 lados iguales.',
          },
          {
            dibujo: reg(5, 480, 138, 112, '#86efac'),
            p: '¿Cuántos lados tiene?',
            ops: ['5', '4', '6'],
            explica: 'Se llama pentágono.',
          },
          {
            dibujo: reg(6, 480, 130, 115, '#fde68a', 30),
            p: '¿Qué figura es?',
            ops: ['Hexágono', 'Pentágono', 'Rectángulo'],
            explica: 'Tiene 6 lados, como las celdas de un panal.',
          },
          {
            dibujo: elipse(480, 130, 110, 110, '#ddd6fe', { trazo: TINTA, g: 4 }),
            p: '¿Cuántas esquinas tiene?',
            ops: ['Ninguna', '4', '1'],
            explica: 'Es un círculo: su borde es una curva.',
          },
        ],
      },
      {
        nombre: 'Cosas con forma',
        tipo: 'clasifica',
        cajas: [
          ['tri', 'Triángulo'],
          ['cua', 'Cuadrado o rectángulo'],
          ['cir', 'Círculo'],
        ],
        mision: [
          'Reparte las cosas según su forma.',
          'Imagina que dibujas el borde de cada cosa.',
          'Las figuras están por todas partes.',
        ],
        cosas: [
          ['Puerta', 'cua', 'tiene 4 lados, dos largos y dos cortos.'],
          ['Rueda', 'cir', 'es redonda y por eso gira.'],
          ['Porción de pizza', 'tri', 'tiene tres lados, aunque uno se curve un poco.'],
          ['Moneda', 'cir', 'no tiene esquinas.'],
          ['Señal de peligro', 'tri', 'tiene 3 lados.'],
          ['Página de un libro', 'cua', 'es un rectángulo.'],
          ['Baldosa', 'cua', 'suele ser un cuadrado.'],
          ['Percha', 'tri', 'dibuja un triángulo.'],
        ],
      },
      {
        nombre: '¿Es un polígono?',
        tipo: 'clasifica',
        texto: 'Un polígono está cerrado y todos sus lados son rectos.',
        cajas: [
          ['si', 'Polígono'],
          ['no', 'No lo es'],
        ],
        mision: [
          'Separa los polígonos de las figuras que no lo son.',
          'Busca curvas o huecos en el borde.',
          'Para ser un polígono hay que cumplir las dos cosas: estar cerrado y tener lados rectos.',
        ],
        cosas: [
          ['Triángulo', 'si', 'es el polígono con menos lados.'],
          ['Círculo', 'no', 'su borde es curvo.'],
          ['Rectángulo', 'si', 'tiene 4 lados rectos.'],
          ['Óvalo', 'no', 'es una curva alargada.'],
          ['Octógono', 'si', 'tiene 8 lados rectos, como la señal de stop.'],
          ['Letra C', 'no', 'está abierta.'],
          ['Estrella de 5 puntas', 'si', 'tiene 10 lados rectos y está cerrada.'],
        ],
      },
    ],
  },
};
