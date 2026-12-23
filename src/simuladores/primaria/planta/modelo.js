/* Una judía en su maceta. Condiciones: agua, luz, calor (0 poco, 1 bien, 2 mucho) y tierra (false = algodón). */
export const nueva = () => ({ dia: 0, alto: 0, salud: 1, brote: 0, verde: 1, muerta: false, porque: '' });
export function dia(p, c) {
  if (p.muerta) return { ...p, dia: p.dia + 1 };
  const q = { ...p, dia: p.dia + 1 };
  if (q.brote < 1) {
    /* para germinar bastan agua y calor: la luz da igual */
    q.brote = Math.min(1, q.brote + (c.agua === 0 ? 0 : c.agua === 2 ? 0.1 : 0.2) * (c.calor === 0 ? 0.1 : 1));
    q.porque =
      c.agua === 0
        ? 'Sin agua la semilla sigue dormida.'
        : c.calor === 0
          ? 'Hace demasiado frío para germinar.'
          : q.brote < 1
            ? 'La semilla se hincha y saca la raíz.'
            : '¡Ha brotado!';
    return q;
  }
  const come = c.luz === 0 ? 0 : c.luz === 1 ? 1 : 0.9,
    reserva = q.dia < 12;
  q.verde = Math.max(0, Math.min(1, q.verde + (c.luz === 0 ? -0.15 : 0.2)));
  const mal =
    (c.agua === 0 ? 0.16 : c.agua === 2 ? 0.07 : 0) +
    (c.calor === 0 ? 0.1 : c.calor === 2 ? 0.06 : 0) +
    (c.luz === 0 && !reserva ? 0.1 : 0) +
    (!c.tierra && q.dia > 16 ? 0.05 : 0);
  q.salud = Math.max(0, Math.min(1, q.salud - mal + (mal ? 0 : 0.12)));
  q.alto +=
    (c.luz === 0 ? (reserva ? 2.4 : 0.6) : 1.5 * come) * (c.agua === 1 ? 1 : 0.4) * (c.calor === 1 ? 1 : 0.4) * q.salud;
  q.alto = Math.min(45, q.alto);
  q.porque =
    q.salud <= 0
      ? c.agua === 0
        ? 'Se ha secado.'
        : c.luz === 0
          ? 'Se ha quedado sin alimento: sin luz no puede fabricarlo.'
          : c.agua === 2
            ? 'Se han podrido las raíces por exceso de agua.'
            : c.calor !== 1
              ? 'La temperatura no era la adecuada.'
              : 'Se han acabado los minerales: el algodón no tiene.'
      : c.agua === 0
        ? 'Las hojas se arrugan: tiene sed.'
        : c.luz === 0
          ? 'Crece larga, débil y amarilla, buscando la luz.'
          : c.agua === 2
            ? 'Con tanta agua, las raíces no respiran.'
            : c.calor === 0
              ? 'El frío la frena.'
              : c.calor === 2
                ? 'Sufre con tanto calor.'
                : !c.tierra && q.dia > 16
                  ? 'En el algodón le empiezan a faltar minerales.'
                  : 'Crece sana.';
  if (q.salud <= 0) q.muerta = true;
  return q;
}
