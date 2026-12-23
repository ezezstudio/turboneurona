/* Todo en megavatios, hora a hora. Es una ciudad inventada. */
export const FUENTES = [
  { id: 'sol', nombre: 'Sol', color: '#eda100' },
  { id: 'viento', nombre: 'Viento', color: '#1baf7a' },
  { id: 'agua', nombre: 'Agua', color: '#2a78d6' },
  { id: 'gas', nombre: 'Gas', color: '#4a3aa7' },
  { id: 'bateria', nombre: 'Baterías', color: '#e34948' },
];
export const DEMANDA = [
  52, 47, 44, 43, 44, 50, 62, 76, 84, 86, 86, 87, 88, 86, 82, 80, 82, 86, 93, 99, 100, 94, 80, 64,
];
export const DIAS = [
  { id: 'bueno', nombre: 'Sol y viento', sol: 1, viento: 1 },
  { id: 'nublado', nombre: 'Nublado con viento', sol: 0.25, viento: 1.1 },
  { id: 'calma', nombre: 'Sol sin viento', sol: 1, viento: 0.1 },
];
const SOPLA = [
  0.62, 0.66, 0.7, 0.7, 0.66, 0.6, 0.52, 0.45, 0.42, 0.4, 0.42, 0.45, 0.5, 0.55, 0.6, 0.62, 0.64, 0.62, 0.6, 0.58, 0.58,
  0.6, 0.62, 0.62,
];
const alumbra = h => (h <= 6 || h >= 20 ? 0 : Math.sin(((h - 6) / 14) * Math.PI));
export function dia(p, tiempo) {
  const t = DIAS.find(d => d.id === tiempo);
  /* Se repite dos veces para que las baterías empiecen el día como lo acaban */
  let carga = 0,
    horas;
  for (let v = 0; v < 2; v++)
    horas = DEMANDA.map((pide, h) => {
      const r = {
        h,
        pide,
        sol: p.sol * alumbra(h) * t.sol,
        viento: p.viento * SOPLA[h] * t.viento,
        agua: 0,
        gas: 0,
        bateria: 0,
      };
      let falta = pide - r.sol - r.viento;
      if (falta < 0) {
        const cabe = Math.min(-falta, p.bateria - carga);
        carga += cabe;
        const usa = pide / (r.sol + r.viento);
        r.sobra = -falta - cabe;
        r.sol *= usa;
        r.viento *= usa;
        falta = 0;
      }
      r.agua = Math.min(falta, p.agua);
      falta -= r.agua;
      r.bateria = Math.min(falta, carga);
      carga -= r.bateria;
      falta -= r.bateria;
      r.gas = Math.min(falta, p.gas);
      falta -= r.gas;
      r.falta = falta < 0.05 ? 0 : falta;
      return r;
    });
  const suma = k => horas.reduce((a, r) => a + (r[k] ?? 0), 0),
    dada = FUENTES.reduce((a, f) => a + suma(f.id), 0);
  return {
    horas,
    apagon: horas.filter(r => r.falta).length,
    renovable: dada ? 100 * (1 - suma('gas') / dada) : 0,
    co2: suma('gas') * 0.4,
    sobra: suma('sobra'),
  };
}
