// Alejandro Montejo de Luna · Solución de referencia
import {buscar,planos} from './rutas.mjs';

export function estimacion(i,{fin,ancho}) {
  const x = i % ancho, y = Math.floor(i/ancho);
  return Math.abs(x - fin % ancho) + Math.abs(y - Math.floor(fin/ancho));
}
export function decidir(filas) {
  const r = buscar(filas,'astar',estimacion);
  return {...r, accion:r.coste===null?'revisar plano':'proponer ruta'};
}
if (import.meta.main) {
  for (const [nombre,p] of Object.entries(planos)) {
    const {pasos,coste,accion}=decidir(p);
    console.log(nombre,{pasos,coste,accion});
  }
}
