/* Con guiones entre sílabas y tal como se escriben. La tónica es la del asterisco. */
export const PALABRAS =
  'ca-*mión *ár-bol *mé-di-co re-*loj ven-*ta-na ca-*fé *pá-ja-ro *lá-piz pa-*pel e-*xa-men *mú-si-ca com-*pás a-*zú-car te-*lé-fo-no pa-*red *jo-ven *brú-ju-la jar-*dín *tú-nel so-*fá di-*fí-cil cus-*ca-bel *crí-me-nes *lu-nes'
    .split(' ')
    .map((w, id) => {
      const s = w.split('-'),
        t = s.findIndex(q => q[0] === '*'),
        sil = s.map(q => q.replace('*', '')),
        palabra = sil.join(''),
        tilde = /[áéíóú]/.test(palabra),
        quita = q => q.replace(/[áéíóú]/g, c => 'aeiou'['áéíóú'.indexOf(c)]);
      return {
        id,
        palabra,
        sil: sil.map(quita),
        sin: quita(palabra),
        t,
        tilde,
        tipo: ['aguda', 'llana', 'esdrujula'][Math.min(2, sil.length - 1 - t)],
      };
    });
export const TIPOS = [
  { id: 'aguda', nombre: 'Aguda' },
  { id: 'llana', nombre: 'Llana' },
  { id: 'esdrujula', nombre: 'Esdrújula' },
];
export function regla(w) {
  const f = w.palabra.at(-1),
    vns = /[aeiounsáéíóú]/.test(f),
    como = `termina en ${/[nsáéíóúaeiou]/.test(f) ? (/[ns]/.test(f) ? f : 'vocal') : f}`;
  if (w.tipo === 'esdrujula') return 'Las esdrújulas llevan tilde siempre.';
  if (w.tipo === 'aguda') return vns ? `Es aguda y ${como}: lleva tilde.` : `Es aguda, pero ${como}: no lleva tilde.`;
  return vns ? `Es llana y ${como}: no lleva tilde.` : `Es llana y ${como}: lleva tilde.`;
}
