/* diámetro en km · distancia en millones de km · año en días terrestres
   inclinación del eje en grados · radio = tamaño inventado de la vista Órbitas
   Datos sin cotejar uno a uno; para comprobarlos: nssdc.gsfc.nasa.gov/planetary/factsheet */
export const PLANETAS = [
  { id: 'mercurio', nombre: 'Mercurio', color: '#9a938d', diametro: 4879, distancia: 57.9, ano: 88, eje: 0, radio: 6,
    dia: '176 días', lunas: 'Ninguna', calor: 'De −180 a 430 °C', luz: '3 minutos',
    dato: 'Es el planeta más pequeño y el más rápido: da una vuelta al Sol en solo 88 días.' },
  { id: 'venus', nombre: 'Venus', color: '#e6c27a', diametro: 12104, distancia: 108.2, ano: 224.7, eje: 177, radio: 9,
    dia: '117 días', lunas: 'Ninguna', calor: 'Unos 464 °C', luz: '6 minutos',
    dato: 'Es el planeta más caliente, aunque Mercurio está más cerca del Sol. Sus nubes atrapan el calor como una manta muy gorda.' },
  { id: 'tierra', nombre: 'La Tierra', color: '#2b7cc9', diametro: 12756, distancia: 149.6, ano: 365.25, eje: 23.4, radio: 9.5,
    dia: '24 horas', lunas: '1', calor: 'Unos 15 °C', luz: '8 minutos',
    dato: 'Es nuestra casa y el único lugar donde sabemos que hay vida. La mayor parte de su superficie es agua.' },
  { id: 'marte', nombre: 'Marte', color: '#c1603a', diametro: 6792, distancia: 228, ano: 687, eje: 25.2, radio: 7.5,
    dia: '24 h y 40 min', lunas: '2', calor: 'Unos −65 °C', luz: '13 minutos',
    dato: 'Es rojo porque su suelo está lleno de óxido, como un clavo viejo. Tiene el volcán más alto conocido: el monte Olimpo.' },
  { id: 'jupiter', nombre: 'Júpiter', color: '#c99a6e', diametro: 142984, distancia: 778.5, ano: 4331, eje: 3.1, radio: 24,
    dia: 'Casi 10 horas', lunas: 'Más de 100', calor: 'Unos −110 °C', luz: '43 minutos',
    dato: 'Es el más grande. Su mancha roja es una tormenta gigante en la que cabría la Tierra entera.' },
  { id: 'saturno', nombre: 'Saturno', color: '#e2ca92', diametro: 120536, distancia: 1432, ano: 10747, eje: 26.7, radio: 19, anillos: true,
    dia: 'Casi 11 horas', lunas: 'Más de 290', calor: 'Unos −140 °C', luz: '1 h y 20 min',
    dato: 'Sus anillos están hechos de trozos de hielo y roca. Algunos son como un grano de arena y otros como una casa.' },
  { id: 'urano', nombre: 'Urano', color: '#9bdbe1', diametro: 51118, distancia: 2867, ano: 30589, eje: 97.8, radio: 14,
    dia: '17 horas', lunas: 'Casi 30', calor: 'Unos −195 °C', luz: '2 h y 40 min',
    dato: 'Gira tumbado, como una pelota que rueda por su órbita. Seguramente algo enorme chocó con él hace mucho tiempo.' },
  { id: 'neptuno', nombre: 'Neptuno', color: '#4270d3', diametro: 49528, distancia: 4515, ano: 59800, eje: 28.3, radio: 14,
    dia: '16 horas', lunas: '16', calor: 'Unos −200 °C', luz: '4 h y 10 min',
    dato: 'Es el más lejano y el que tarda más en dar la vuelta al Sol. Allí soplan los vientos más rápidos de todos los planetas.' },
];
export const UA = 149.6;
export const VELOCIDADES = [1, 5, 10, 30, 100, 365.25, 3652.5];
export const LEYENDAS = {
  orbitas: 'Los planetas y sus distancias están cambiados de tamaño para que se vean bien. Lo que tarda cada uno en dar la vuelta sí es de verdad, comparado con los demás.',
  distancias: 'Ahora las distancias son las de verdad. Usa la lupa para acercarte. A esta escala los planetas serían tan pequeños que no se verían: los puntos solo marcan dónde están.',
  tamanos: 'Estos son los tamaños de verdad, unos al lado de otros. El Sol es tan grande que solo cabe un trozo.',
};
