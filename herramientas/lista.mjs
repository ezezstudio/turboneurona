/* Escribe SIMULADORES-POR-NIVEL.md: node herramientas/lista.mjs
   Junta curriculo.txt (qué bloque del BOCM cubre cada actividad) con las fichas de src/simuladores. */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { leeFichas } from './fichas.mjs';
const raiz = new URL('../', import.meta.url),
  lee = f => readFileSync(new URL(f, raiz), 'utf8');
const NOMBRE = { primaria: 'Primaria', eso: 'ESO', bachillerato: 'Bachillerato' };
const fichas = leeFichas(fileURLToPath(raiz));
let nivel,
  s = '',
  filas = false;
const usados = new Set();
const cierra = () => {
  if (filas) s += '\n';
  filas = false;
};
const tabla = n => {
  const l = Object.entries(fichas)
    .filter(([k]) => k.startsWith(`${n}/`))
    .sort((a, b) => a[1].curso.localeCompare(b[1].curso, 'es') || a[1].titulo.localeCompare(b[1].titulo, 'es'));
  return `### Las ${l.length} actividades de ${NOMBRE[n]}\n\n| Curso | Actividad | Qué se hace |\n| --- | --- | --- |\n${l.map(([, f]) => `| ${f.curso} | **${f.titulo}** | ${f.texto} |`).join('\n')}\n\n`;
};
for (const l of lee('herramientas/curriculo.txt').split('\n').filter(Boolean)) {
  if (l.startsWith('# ')) {
    cierra();
    nivel = l.slice(2).trim();
    s += `## ${NOMBRE[nivel]}\n\n${tabla(nivel)}### Qué cubre cada una, por materias\n\n`;
    continue;
  }
  if (l.startsWith('## ')) {
    cierra();
    s += `#### ${l.slice(3)}\n\n| Curso | Bloque del currículo | Actividades |\n| --- | --- | --- |\n`;
    filas = true;
    continue;
  }
  const [curso, bloque, ids, nota] = l.split('|').map(t => t.trim());
  const nombres = ids
    .split(' ')
    .filter(Boolean)
    .map(id => {
      const f = fichas[`${nivel}/${id}`];
      if (!f) throw new Error(`No existe ${nivel}/${id}`);
      usados.add(`${nivel}/${id}`);
      return f.titulo;
    });
  s += `| ${curso} | ${bloque} | ${[nombres.join('; '), nota && `*${nota}*`].filter(Boolean).join('. ') || '—'} |\n`;
}
cierra();
const sueltos = Object.keys(fichas).filter(k => !usados.has(k));
if (sueltos.length) console.warn('Sin bloque:', sueltos.join(' '));
const cuenta = n => Object.keys(fichas).filter(k => k.startsWith(`${n}/`)).length;
writeFileSync(
  new URL('SIMULADORES-POR-NIVEL.md', raiz),
  `# Actividades por nivel

Qué actividades de Turboneurona hacen falta para recorrer un temario completo, de 1.º de Primaria a 2.º de Bachillerato, y qué parte cubre cada una. La base es el currículo oficial de la Comunidad de Madrid (España), pero todo está pensado para cualquier país de habla hispana.

| Nivel | Cursos | Actividades |
| --- | --- | --- |
${Object.entries(NOMBRE)
  .map(
    ([n, t]) =>
      `| ${t} | ${{ primaria: '1.º a 6.º', eso: '1.º a 4.º', bachillerato: '1.º y 2.º' }[n]} | ${cuenta(n)} |`,
  )
  .join('\n')}
| **Total** | | **${Object.keys(fichas).length}** |

## De dónde sale

- **Primaria:** Decreto 61/2022, de 13 de julio (BOCM de 18 de julio de 2022).
- **ESO:** Decreto 65/2022, de 20 de julio (BOCM de 26 de julio de 2022).
- **Bachillerato:** Decreto 64/2022, de 20 de julio (BOCM de 26 de julio de 2022).
- **Cambios:** Decreto 59/2024 (BOCM de 13 de junio de 2024, con corrección de errores el 19 de junio). Añade un tema a Geografía e Historia de ESO y reglas de los programas bilingües.

En diciembre de 2026 no he encontrado ningún cambio posterior en los contenidos. Conviene volver a mirarlo al empezar cada curso.

La lista se apoya en los apartados de contenidos de cada materia, que he repasado bloque a bloque sin leer entera la letra pequeña de cada uno. Los criterios de evaluación no los he revisado uno por uno.

## Cómo leerlo

- Cada nivel tiene primero la lista de actividades y después una tabla por materia, con los bloques del decreto.
- Un tema puede repetirse en varios niveles, pero nunca es la misma actividad: en Primaria se ve, en ESO se mide y en Bachillerato se calcula con el modelo completo. Por ejemplo, el átomo se construye en ESO y emite espectros en Bachillerato.
- Una actividad puede servir para más de un bloque o de una materia.
- «Cubrir» un bloque quiere decir que su idea central se puede practicar aquí. No sustituye a las clases, a los libros ni a los ejercicios.
- Donde no hay actividad, se dice por qué. Suele ser porque hay que hablar, leer, moverse o usar las manos.
- La Religión no está: su currículo no lo fijan estos decretos.

${s.trim()}
`,
);
console.log(Object.keys(fichas).length, 'actividades');
