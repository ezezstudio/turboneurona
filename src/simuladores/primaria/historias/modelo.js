/* Una historia son páginas { id, texto, opciones: [{ texto, a }] }. Sin opciones, la página es un final. */
export const CUENTO = [
  {
    id: 1,
    texto: 'Vuelves del colegio y encuentras una llave dorada en el suelo. En la etiqueta pone: «Torre del reloj».',
    opciones: [
      { texto: 'Ir a la torre', a: 2 },
      { texto: 'Llevar la llave a objetos perdidos', a: 3 },
    ],
  },
  {
    id: 2,
    texto: 'La puerta de la torre se abre con un crujido. Hay una escalera que sube y una trampilla que baja.',
    opciones: [
      { texto: 'Subir la escalera', a: 4 },
      { texto: 'Abrir la trampilla', a: 5 },
    ],
  },
  {
    id: 3,
    texto: 'La encargada sonríe: «¡Es la mía! Llevo una semana sin poder dar cuerda al reloj». Te invita a ayudarla.',
    opciones: [{ texto: 'Acompañarla', a: 4 }],
  },
  {
    id: 4,
    texto:
      'Arriba, los engranajes son más altos que tú. Giras la llave y el reloj da las cinco. Todo el pueblo aplaude.',
    opciones: [],
  },
  {
    id: 5,
    texto:
      'Abajo hay un sótano oscuro lleno de… ¡gatos! El ruido misterioso de la torre eran ellos. Adoptas al más pequeño.',
    opciones: [],
  },
];
export const nuevo = () => [{ id: 1, texto: '', opciones: [] }];
/* Nivel de cada página según los pasos que hay desde la primera. Las que no se alcanzan van al final. */
export function coloca(pags) {
  const nivel = { [pags[0].id]: 0 },
    cola = [pags[0].id];
  while (cola.length) {
    const id = cola.shift();
    for (const o of pags.find(p => p.id === id)?.opciones ?? [])
      if (o.a && !(o.a in nivel)) {
        nivel[o.a] = nivel[id] + 1;
        cola.push(o.a);
      }
  }
  const tope = Math.max(...Object.values(nivel)),
    filas = {};
  for (const p of pags) {
    const n = nivel[p.id] ?? tope + 1;
    (filas[n] ??= []).push(p);
  }
  const cols = Object.keys(filas).length,
    sitio = {};
  Object.values(filas).forEach((l, c) =>
    l.forEach((p, i) => {
      sitio[p.id] = {
        x: cols === 1 ? 480 : 70 + (c * 820) / (cols - 1),
        y: 150 + (i - (l.length - 1) / 2) * Math.min(78, 250 / l.length),
        suelta: !(p.id in nivel),
      };
    }),
  );
  return sitio;
}
