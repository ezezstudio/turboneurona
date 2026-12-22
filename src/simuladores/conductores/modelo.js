/* Formas centradas en (0, 0), de -95 a 95, para ponerlas entre las dos pinzas */
export const MATERIALES = [
  { id: 'clavo', nombre: 'Clavo de hierro', conduce: true, color: '#8b98a9', d: 'M-95 -20h12v13h156l22 7l-22 7h-156v13h-12z', porque: 'El hierro es un metal, y los metales conducen la electricidad.' },
  { id: 'goma', nombre: 'Goma de borrar', color: '#f3a6b5', d: 'M-95 -24h190v48h-190z', porque: 'La goma es aislante. Por eso los guantes de los electricistas son de goma.' },
  { id: 'aluminio', nombre: 'Papel de aluminio', conduce: true, color: '#cbd3dd', d: 'M-95 -20L-60 -28L-20 -18L25 -30L60 -20L95 -26V22L55 30L15 20L-30 30L-65 20L-95 26z', porque: 'Parece papel, pero es aluminio: un metal muy buen conductor.' },
  { id: 'madera', nombre: 'Cuchara de madera', color: '#c99a62', d: 'M-95 -7H25Q45 -34 72 -26Q96 -14 95 0Q96 14 72 26Q45 34 25 7H-95z', porque: 'La madera seca es aislante.' },
  { id: 'cobre', nombre: 'Hilo de cobre', conduce: true, color: '#c8743a', d: 'M-95 -5H95V5H-95z', porque: 'El cobre conduce muy bien. Casi todos los cables son de cobre por dentro.' },
  { id: 'plastico', nombre: 'Regla de plástico', color: '#7cc4e8', d: 'M-95 -20h190v40h-190z', porque: 'El plástico es aislante. Por eso los cables van forrados de plástico.' },
  { id: 'grafito', nombre: 'Mina de lápiz', conduce: true, debil: true, color: '#374151', d: 'M-95 -4H86L95 0L86 4H-95z', porque: 'Es de grafito. No es un metal, pero conduce, aunque peor: la bombilla luce menos.' },
  { id: 'vidrio', nombre: 'Varilla de vidrio', color: '#c7e8ea', d: 'M-95 -11H95V11H-95z', porque: 'El vidrio es aislante.' },
  { id: 'llave', nombre: 'Llave', conduce: true, color: '#d6a93b', d: 'M-95 0Q-95 -34 -62 -34Q-34 -34 -31 -8H95V8H84V24H70V8H56V20H42V8H-31Q-34 34 -62 34Q-95 34 -95 0z', porque: 'Es de metal, así que conduce.' },
  { id: 'tela', nombre: 'Tira de tela', color: '#b79ad6', d: 'M-95 -16Q-60 -32 -30 -16T35 -16T95 -16V16Q65 32 35 16T-30 16T-95 16z', porque: 'La tela seca es aislante.' },
];
