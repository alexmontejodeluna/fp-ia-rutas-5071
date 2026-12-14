// Alejandro Montejo de Luna · Hoja de trabajo. Ejecuta con node practica.mjs
import {buscar, planos, leer} from './rutas.mjs';

function estimacion(i, mapa) {
  // Tarea 2. Sustituye el cero por una cota que nunca sobreestime.
  // Calcula fila y columna de i y mapa.fin a partir de mapa.ancho.
  return 0;
}
function decidir(filas) {
  // Tarea 3. Cambia la política para minimizar coste y gestionar el bloqueo.
  return buscar(filas,'bfs');
}
for (const [nombre,p] of Object.entries(planos)) {
  const m=leer(p);
  console.log(nombre,'h inicial',estimacion(m.inicio,m),
    'extracciones',buscar(p,'astar',estimacion).traza.length,'decisión',decidir(p).coste);
}
export {estimacion,decidir};
