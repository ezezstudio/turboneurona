/* Un dibujo con mandos. Todo lo que admite `lab` está explicado en src/componentes/Laboratorio.vue,
   y las funciones para dibujar, con ejemplos, en docs/COMPONENTES.md. */
import { AZUL, GRIS, TINTA, muelle, rect, texto } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

export default {
  titulo: '__TITULO__',
  curso: '__CURSO__',
  texto: 'Una frase que diga qué se hace.',
  /* Solo si imita algo real y responde a lo que se cambia. Si no, quita esta línea: se llamará «actividad» */
  simulador: true,
  /* La explicación de cada curso. Los detalles de `masN` salen desde el curso N */
  cursos: {
    __CURSOS__,
  },
  lab: {
    pestana: 'La medida',
    /* E: lo que se puede cambiar. Los mandos lo modifican */
    inicio: { masa: 0 },
    /* El estado con el que se dibuja la imagen de la portada */
    muestra: { masa: 300 },
    /* [dato, nombre, mínimo, máximo, salto, unidad] */
    mandos: [['masa', 'Masa colgada', 0, 500, 50, 'g']],
    /* Lo que se deduce de E. Las demás funciones reciben `s`: E con estos resultados */
    calcula: E => ({ estira: (E.masa * 9.8) / 250 }),
    /* Lo que se ve, contado para quien no puede verlo */
    etiqueta: s => `Un muelle estirado ${numero(s.estira, 1)} centímetros`,
    /* El dibujo, en un lienzo de 960 × 480 */
    dibuja(s) {
      const y = 160 + s.estira * 10;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(380, 24, 200, 14, GRIS) +
        muelle(480, 38, 480, y, AZUL) +
        rect(430, y, 100, 50, TINTA, { r: 4 }) +
        texto(`${s.masa} g`, 480, y + 32, 20, '#fff')
      );
    },
    nota: 'La constante de este muelle es 25 N/m.',
    dice: s => (s.masa ? 'El muelle se ha estirado.' : 'Cuelga una masa.'),
    panel: s => ({
      cifra: ['Alargamiento', `${numero(s.estira, 1)} cm`],
      datos: [['Masa', `${s.masa} g`]],
      texto: 'Una frase sobre lo que está pasando.',
    }),
    /* De 4 a 6, de fácil a difícil: [qué hay que conseguir, pista, qué se ha aprendido, cómo se comprueba] */
    misiones: [
      ['Estira el muelle.', 'Mueve el mando.', 'Cuanto más pesa, más se estira.', s => s.estira > 0],
      ['Estíralo más de 15 cm.', 'Cuelga más masa.', 'Más peso, más alargamiento.', s => s.estira > 15],
      ['Cuelga 200 g justos.', 'Mira el número del mando.', 'Se estira 7,8 cm.', s => s.masa === 200],
      ['Cuelga el doble: 400 g.', 'Multiplica por dos.', 'Se estira el doble.', s => s.masa === 400],
    ],
  },
};
