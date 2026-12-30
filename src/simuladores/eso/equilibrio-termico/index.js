import { TINTA, AZUL, ROJO, rect, linea, texto, grafica } from '../../../motor/trazos.js';
import { numero } from '../../../motor/lienzo.js';

const S = {
  agua: ['Agua', 4180, '#7dd3fc'],
  aceite: ['Aceite', 2000, '#fde047'],
  hierro: ['Hierro', 450, '#64748b'],
  aluminio: ['Aluminio', 900, '#cbd5e1'],
};

export default {
  titulo: 'Equilibrio térmico',
  curso: '2.º a 4.º',
  texto: 'Mezcla masas a distinta temperatura y calcula la final.',
  simulador: true,
  cursos: {
    2: [
      'El calor es energía que pasa de un cuerpo caliente a otro frío. Cuando los dos tienen la misma temperatura, hay equilibrio térmico.',
      'La temperatura mide lo deprisa que se mueven las partículas.',
    ],
    3: [
      'No todas las sustancias se calientan igual. El calor específico dice cuánta energía hace falta para subir 1 °C un kilo. El del agua es muy alto: 4.180 J.',
      'La energía se transforma y se transfiere, pero la total no cambia.',
    ],
    4: [
      'El calor que cede uno lo gana el otro: m₁·c₁·(T₁ − Tf) = m₂·c₂·(Tf − T₂). De ahí sale la temperatura final.',
      'En un cambio de estado, la temperatura no sube aunque des calor: se usa en separar las partículas.',
    ],
    mas4: [
      [
        'El mar suaviza el clima',
        'El agua tarda en calentarse y en enfriarse. Por eso en Valencia hay menos diferencia entre invierno y verano que en Madrid.',
      ],
    ],
  },
  lab: {
    pestana: 'El calor',
    inicio: { q: 'hierro', m: 500, T: 90, M: 500, t: 20, k: 0, va: false },
    muestra: { k: 1 },
    titular: { id: 'q', nombre: 'Cuerpo caliente', opciones: Object.entries(S).map(([k, v]) => [k, v[0]]) },
    mandos: [
      ['m', 'Masa caliente', 100, 2000, 100, 'g'],
      ['T', 'Su temperatura', 30, 100, 5, '°C'],
      ['M', 'Masa de agua', 100, 2000, 100, 'g'],
      ['t', 'Temperatura del agua', 0, 30, 5, '°C'],
      {
        boton: 'Juntarlos',
        icono: 'pi pi-play',
        principal: true,
        hace: E => {
          E.k = 0;
          E.va = true;
        },
      },
    ],
    calcula(E) {
      const C = (E.m / 1000) * S[E.q][1],
        D = (E.M / 1000) * 4180,
        f = (C * E.T + D * E.t) / (C + D),
        e = E.va ? Math.exp(-E.k) : 1;
      return { f, a: f + (E.T - f) * e, b: f + (E.t - f) * e, Q: (C * (E.T - f)) / 1000, igual: E.va && E.k > 4 };
    },
    anima(E, dt) {
      if (E.va && E.k < 4.2) E.k += dt * 0.9;
    },
    etiqueta: s => `El cuerpo está a ${numero(s.a, 0)} grados y el agua a ${numero(s.b, 0)}`,
    dibuja(s) {
      const h = 60 + s.M * 0.1,
        a = 50 + Math.cbrt(s.m) * 7,
        y = 420 - h,
        by = s.va ? 418 - a * 0.75 : 70,
        c = t => `hsl(${210 - t * 2} 75% 60%)`;
      return (
        rect(0, 0, 960, 480, '#f8fafc') +
        rect(110, y, 340, h, c(s.b), { op: 0.6 }) +
        rect(280 - a / 2, by, a, a * 0.75, S[s.q][2], {
          trazo: ROJO,
          g: 2 + s.a / 12,
          r: s.q === 'agua' || s.q === 'aceite' ? 20 : 3,
        }) +
        texto(`${numero(s.a, 0)} °C`, 280, by + a * 0.45, 22) +
        linea(
          [
            [110, 130],
            [110, 422],
            [450, 422],
            [450, 130],
          ],
          TINTA,
          7,
        ) +
        texto(`agua: ${numero(s.b, 0)} °C`, 280, 456, 22) +
        grafica({
          x: 590,
          y: 50,
          w: 340,
          h: 350,
          ejeX: [0, 4, 1, 'tiempo'],
          ejeY: [0, 100, 20, '°C'],
          curvas: [
            { f: k => s.f + (s.T - s.f) * Math.exp(-k), color: ROJO },
            { f: k => s.f + (s.t - s.f) * Math.exp(-k), color: AZUL },
          ],
          puntos: s.va
            ? [
                [Math.min(4, s.k), s.a, ROJO],
                [Math.min(4, s.k), s.b, AZUL],
              ]
            : [],
        })
      );
    },
    nota: 'Recipiente ideal: no se escapa calor. Los líquidos calientes van en una bolsa, sin mezclarse.',
    panel: (s, c) => ({
      cifra: ['Temperatura final', `${numero(s.f, 1)} °C`],
      datos: [
        ['Calor que pasa', `${numero(s.Q, 1)} kJ`],
        ['Calor específico', `${S[s.q][1]} J/(kg·°C)`],
        ['El agua sube', `${numero(s.f - s.t, 1)} °C`],
      ],
      texto:
        c === 4
          ? 'Tf = (m₁c₁T₁ + m₂c₂T₂) : (m₁c₁ + m₂c₂)'
          : 'Con la misma masa, el agua cambia menos de temperatura que el hierro.',
    }),
    misiones: [
      [
        'Junta el hierro con el agua y espera a que se igualen.',
        'Pulsa «Juntarlos».',
        'El hierro baja mucho y el agua sube poco: tienen distinto calor específico.',
        s => s.q === 'hierro' && s.igual,
      ],
      [
        'Con agua caliente y agua fría en la misma cantidad, consigue 50 °C.',
        'Con masas iguales de lo mismo, sale la media.',
        'La media de 80 y 20, por ejemplo.',
        s => s.q === 'agua' && s.m === s.M && Math.abs(s.f - 50) < 0.1,
      ],
      [
        'Calienta el agua más de 40 grados usando metal.',
        'Mucho metal, muy caliente, y poca agua.',
        'Al metal le cuesta: guarda poca energía por kilo.',
        s => ['hierro', 'aluminio'].includes(s.q) && s.f - s.t > 40,
      ],
      [
        'Haz que pasen más de 200 kJ de calor.',
        'Busca la sustancia que más energía guarda y pon mucha.',
        'El agua es un gran almacén de calor: por eso va en los radiadores.',
        s => s.Q > 200,
      ],
    ],
  },
};
