export const LUGARES = [
  {
    id: 'desierto',
    nombre: 'Desierto',
    cielo: '#f7dfa8',
    suelo: '#dcab5c',
    texto: 'Mucho calor de día, poca agua y arena blanda.',
  },
  { id: 'polo', nombre: 'Polo Norte', cielo: '#cfe0ec', suelo: '#f6fafc', texto: 'Muchísimo frío, nieve y hielo.' },
  {
    id: 'selva',
    nombre: 'Selva',
    cielo: '#bfe0cb',
    suelo: '#4c7f3f',
    texto: 'Calor, lluvia y árboles muy altos. Hay muchos depredadores.',
  },
  {
    id: 'mar',
    nombre: 'Mar',
    cielo: '#4e9fd6',
    suelo: '#d8c48c',
    texto: 'Agua por todas partes. Para vivir aquí hay que nadar bien.',
  },
];
export const RASGOS = [
  {
    id: 'piel',
    nombre: 'Piel',
    op: [
      ['corto', 'Pelo corto'],
      ['denso', 'Pelo largo y denso'],
      ['lisa', 'Lisa, con grasa'],
    ],
  },
  {
    id: 'color',
    nombre: 'Color',
    op: [
      ['arena', 'Arena'],
      ['blanco', 'Blanco'],
      ['verde', 'Verde'],
      ['gris', 'Gris azulado'],
    ],
  },
  {
    id: 'orejas',
    nombre: 'Orejas',
    op: [
      ['grandes', 'Grandes'],
      ['chicas', 'Pequeñas'],
      ['no', 'Sin orejas'],
    ],
  },
  {
    id: 'patas',
    nombre: 'Patas',
    op: [
      ['anchas', 'Anchas'],
      ['garras', 'Para trepar'],
      ['aletas', 'Aletas'],
    ],
  },
  {
    id: 'comida',
    nombre: 'Come',
    op: [
      ['semillas', 'Semillas'],
      ['fruta', 'Fruta'],
      ['peces', 'Peces y focas'],
    ],
  },
];
/* Para cada lugar y rasgo: opción => [vale (1 bien, 0 regular, -1 mal), por qué] */
const T = {
  desierto: {
    piel: {
      corto: [1, 'El pelo corto deja salir el calor.'],
      denso: [-1, 'Con tanto pelo se asa de calor.'],
      lisa: [-1, 'La capa de grasa no deja salir el calor.'],
    },
    color: {
      arena: [1, 'Se confunde con la arena.'],
      blanco: [0, 'El blanco refleja el sol, pero se le ve mucho.'],
      verde: [-1, 'Todos lo ven desde lejos.'],
      gris: [0, 'El gris destaca un poco en la arena.'],
    },
    orejas: {
      grandes: [1, 'Por las orejas grandes pierde calor, como el fénec.'],
      chicas: [0, 'Con orejas pequeñas le cuesta refrescarse.'],
      no: [0, 'Sin orejas pierde menos calor.'],
    },
    patas: {
      anchas: [1, 'Las patas anchas no se hunden en la arena.'],
      garras: [0, 'Aquí casi no hay dónde trepar.'],
      aletas: [-1, 'Con aletas no puede andar por la arena.'],
    },
    comida: {
      semillas: [1, 'Hay semillas secas, y casi no necesita beber.'],
      fruta: [0, 'Hay muy poca fruta.'],
      peces: [-1, 'No hay peces en el desierto.'],
    },
  },
  polo: {
    piel: {
      corto: [-1, 'Con el pelo corto se congela.'],
      denso: [1, 'El pelo denso guarda el calor.'],
      lisa: [1, 'La grasa bajo la piel es un gran abrigo.'],
    },
    color: {
      arena: [-1, 'En la nieve se le ve enseguida.'],
      blanco: [1, 'Sobre la nieve no se le ve.'],
      verde: [-1, 'En la nieve se le ve enseguida.'],
      gris: [0, 'Se le ve un poco.'],
    },
    orejas: {
      grandes: [-1, 'Por las orejas grandes pierde mucho calor.'],
      chicas: [1, 'Las orejas pequeñas pierden poco calor, como las del zorro ártico.'],
      no: [1, 'Sin orejas no pierde calor por ahí.'],
    },
    patas: {
      anchas: [1, 'Las patas anchas hacen de raquetas en la nieve.'],
      garras: [0, 'Las garras agarran en el hielo, pero se hunden en la nieve.'],
      aletas: [0, 'Nada bien, pero en tierra es lento.'],
    },
    comida: {
      semillas: [-1, 'En el hielo no crecen semillas.'],
      fruta: [-1, 'En el hielo no hay fruta.'],
      peces: [1, 'En el mar helado hay peces y focas.'],
    },
  },
  selva: {
    piel: {
      corto: [1, 'Pelo ligero para un sitio caluroso.'],
      denso: [-1, 'Pasa demasiado calor y no se seca nunca.'],
      lisa: [-1, 'La grasa le da demasiado calor.'],
    },
    color: {
      arena: [0, 'Se le ve un poco entre las hojas.'],
      blanco: [-1, 'Los depredadores lo ven enseguida.'],
      verde: [1, 'Se esconde entre las hojas.'],
      gris: [0, 'En la sombra pasa casi desapercibido.'],
    },
    orejas: {
      grandes: [1, 'Oye a los depredadores aunque no los vea.'],
      chicas: [0, 'Oye peor el peligro.'],
      no: [-1, 'No oye llegar el peligro.'],
    },
    patas: {
      anchas: [0, 'Se queda en el suelo, lejos de la fruta.'],
      garras: [1, 'Trepa a los árboles, donde está la comida.'],
      aletas: [-1, 'No puede trepar ni andar bien.'],
    },
    comida: {
      semillas: [0, 'Hay semillas, pero muchas están arriba.'],
      fruta: [1, 'Hay fruta todo el año.'],
      peces: [-1, 'Lejos del río no hay peces.'],
    },
  },
  mar: {
    piel: {
      corto: [-1, 'Pasa frío y el pelo lo frena.'],
      denso: [0, 'Abriga, pero lo frena al nadar.'],
      lisa: [1, 'Resbala en el agua y la grasa lo abriga.'],
    },
    color: {
      arena: [0, 'Solo se esconde cerca del fondo.'],
      blanco: [-1, 'Se le ve desde lejos.'],
      verde: [0, 'Se esconde entre las algas.'],
      gris: [1, 'Se confunde con el agua.'],
    },
    orejas: {
      grandes: [-1, 'Las orejas grandes lo frenan.'],
      chicas: [0, 'Las orejas lo frenan un poco.'],
      no: [1, 'Sin orejas nada más deprisa.'],
    },
    patas: {
      anchas: [0, 'Nada despacio.'],
      garras: [-1, 'Con garras apenas avanza.'],
      aletas: [1, 'Con aletas nada rapidísimo.'],
    },
    comida: {
      semillas: [-1, 'En el mar no hay semillas.'],
      fruta: [-1, 'En el mar no hay fruta.'],
      peces: [1, 'Hay peces de sobra.'],
    },
  },
};
export const examina = (lugar, a) =>
  RASGOS.map(r => {
    const [v, p] = T[lugar][r.id][a[r.id]];
    return { id: r.id, v, p };
  });
export const puntos = l => Math.max(0, Math.min(100, 50 + l.reduce((s, r) => s + r.v, 0) * 10));
