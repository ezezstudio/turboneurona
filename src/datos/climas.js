/* Temperatura media (°C) y lluvia (mm) de cada mes, de enero a diciembre. Valores normales 1991-2020
   de AEMET, tomados de las tablas de Wikipedia en español. x, y: sitio en datos/espana.json
   (canarias: true usa el recuadro de las islas). */
export const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
export const CIUDADES = [
  { id: 'santander', nombre: 'Santander', clima: 'oceanico', x: 47.5, y: 7.4, t: [10.0, 9.8, 11.6, 12.8, 15.5, 18.1, 20.1, 20.8, 18.9, 16.5, 12.8, 10.8], p: [114, 98, 96, 99, 76, 63, 54, 58, 91, 121, 172, 128] },
  { id: 'coruna', nombre: 'A Coruña', clima: 'oceanico', x: 12.3, y: 8.3, t: [11.0, 11.1, 12.5, 13.4, 15.5, 17.7, 19.3, 19.9, 18.8, 16.5, 13.4, 11.8], p: [121, 88, 88, 87, 66, 46, 31, 41, 57, 121, 150, 122] },
  { id: 'madrid', nombre: 'Madrid', clima: 'interior', x: 48.3, y: 37.8, t: [5.8, 7.2, 10.3, 12.8, 17.0, 22.3, 25.6, 25.2, 20.6, 15.2, 9.6, 6.4], p: [28, 30, 32, 39, 41, 20, 9, 10, 25, 57, 47, 34] },
  { id: 'palma', nombre: 'Palma', clima: 'costa', x: 96.8, y: 46.3, t: [12.1, 12.1, 13.8, 15.9, 19.2, 23.2, 26.0, 26.6, 23.8, 20.4, 15.9, 13.4], p: [44, 37, 29, 38, 32, 14, 5, 22, 60, 73, 68, 49] },
  { id: 'almeria', nombre: 'Almería', clima: 'seco', x: 57.7, y: 73.6, t: [12.8, 13.4, 15.1, 17.1, 20.1, 23.6, 26.4, 27.1, 24.2, 20.6, 16.3, 13.8], p: [21, 23, 21, 15, 11, 6, 1, 2, 16, 25, 25, 32] },
  { id: 'navacerrada', nombre: 'Puerto de Navacerrada', clima: 'montana', x: 45.9, y: 34.2, t: [-0.1, 0.2, 2.4, 4.2, 8.3, 13.6, 17.4, 17.3, 12.8, 7.8, 2.8, 1.0], p: [143, 119, 118, 128, 120, 51, 18, 31, 61, 170, 174, 150] },
  { id: 'tenerife', nombre: 'Santa Cruz de Tenerife', clima: 'canario', canarias: true, x: 18, y: 11.3, t: [18.3, 18.4, 19.0, 19.9, 21.3, 23.2, 25.1, 25.8, 25.0, 23.6, 21.4, 19.5], p: [29, 34, 38, 10, 4, 1, 0, 4, 4, 24, 36, 37] },
];
export const CLIMAS = {
  oceanico: { nombre: 'Oceánico', color: '#15803d', texto: 'Llueve durante todo el año y no hace ni mucho frío ni mucho calor. El mar suaviza la temperatura.', plantas: 'Bosques de robles y hayas, y prados siempre verdes.', pista: 'Llueve bastante todos los meses, también en verano.' },
  interior: { nombre: 'Mediterráneo de interior', color: '#b45309', texto: 'Inviernos fríos y veranos muy calurosos y secos. Está lejos del mar, que es el que suaviza las temperaturas.', plantas: 'Encinas, jaras y tomillo.', pista: 'Hay mucha diferencia entre el invierno y el verano, y en verano casi no llueve.' },
  costa: { nombre: 'Mediterráneo de costa', color: '#d97706', texto: 'Inviernos suaves y veranos calurosos y secos. Llueve sobre todo en otoño.', plantas: 'Pinos, olivos, romero y palmitos.', pista: 'El invierno es suave, el verano es seco y en otoño llueve más.' },
  seco: { nombre: 'Mediterráneo seco', color: '#ca8a04', texto: 'Llueve muy poco en todo el año. Los inviernos son suaves y los veranos, calurosos.', plantas: 'Esparto, chumberas y matorrales bajos.', pista: 'Las barras de lluvia son bajísimas todo el año.' },
  montana: { nombre: 'De montaña', color: '#64748b', texto: 'Inviernos largos y fríos, con nieve, y veranos frescos. Llueve o nieva mucho.', plantas: 'Pinos y, más arriba, solo piornos y pastos.', pista: 'En invierno la temperatura ronda los 0 °C.' },
  canario: { nombre: 'Subtropical', color: '#be185d', texto: 'Temperaturas suaves todo el año, como en primavera. En la costa llueve poco.', plantas: 'Dragos, cardones y tabaibas; en las cumbres, pinos canarios.', pista: 'La línea de temperatura casi no sube ni baja en todo el año.' },
};
export const media = v => v.reduce((a, b) => a + b) / v.length;
