/* dureza: escala de Mohs aproximada. En las rocas, la del conjunto. */
export const MUESTRAS = [
  { id: 'talco', nombre: 'Talco', tipo: 'Mineral', dureza: 1, brillo: 'Como la cera o el nácar', acido: false, iman: false, color: '#dfe8dc', borde: '#8fa38d', forma: 0, uso: 'Se usa en polvos de talco y en pinturas.' },
  { id: 'yeso', nombre: 'Yeso', tipo: 'Mineral', dureza: 2, brillo: 'Como el vidrio o la seda', acido: false, iman: false, color: '#f3efe6', borde: '#a79f8d', forma: 1, uso: 'Sirve para cubrir paredes y hacer escayola.' },
  { id: 'calcita', nombre: 'Calcita', tipo: 'Mineral', dureza: 3, brillo: 'Como el vidrio', acido: true, iman: false, color: '#f6e3b8', borde: '#ae9254', forma: 2, uso: 'Forma las estalactitas de las cuevas.' },
  { id: 'cuarzo', nombre: 'Cuarzo', tipo: 'Mineral', dureza: 7, brillo: 'Como el vidrio', acido: false, iman: false, color: '#dcf0f7', borde: '#6795a8', forma: 3, uso: 'Con él se hacen vidrio y relojes.' },
  { id: 'pirita', nombre: 'Pirita', tipo: 'Mineral', dureza: 6, brillo: 'Como el metal', acido: false, iman: false, color: '#dcb845', borde: '#7a5b0c', forma: 4, uso: 'La llaman «el oro de los tontos». En La Rioja hay cubos perfectos.' },
  { id: 'magnetita', nombre: 'Magnetita', tipo: 'Mineral', dureza: 6, brillo: 'Como el metal', acido: false, iman: true, color: '#4b4f58', borde: '#1f2229', forma: 5, uso: 'De ella se saca hierro.' },
  { id: 'granito', nombre: 'Granito', tipo: 'Roca', dureza: 6, brillo: 'Con granitos brillantes', acido: false, iman: false, color: '#d2c3bd', borde: '#75655f', forma: 0, motas: ['#fff', '#3b3b3f', '#c98f86'], uso: 'Se formó con magma que se enfrió despacio bajo tierra. Con él se hacen bordillos y encimeras.' },
  { id: 'caliza', nombre: 'Caliza', tipo: 'Roca', dureza: 3, brillo: 'Sin brillo', acido: true, iman: false, color: '#d9d4c4', borde: '#8a846f', forma: 1, conchas: true, uso: 'Se formó en el fondo del mar, con conchas y restos. A veces tiene fósiles.' },
  { id: 'basalto', nombre: 'Basalto', tipo: 'Roca', dureza: 6, brillo: 'Sin brillo', acido: false, iman: false, color: '#51525a', borde: '#26272c', forma: 0, motas: ['#26272c', '#33343a'], uso: 'Es lava que se enfrió deprisa. Hay mucho en Canarias.' },
];
export const FORMAS = [
  'M40 210L62 96L140 44L226 70L270 150L240 226L120 240z', 'M50 190L90 70L210 50L268 110L236 220L96 236z', 'M60 200L104 74H262L218 200z',
  'M70 236V120L110 56L150 120V236zM140 236L150 134L186 82L226 140L218 236z', 'M66 104H190V232H66zM66 104L108 62H232L190 104zM190 104L232 62V190L190 232z', 'M150 46L254 120L214 236H86L46 120z'];
