// Alejandro Montejo de Luna · Genera una copia autónoma, sin llamadas de red.
import {readFileSync as leerTexto,writeFileSync as guardar} from 'node:fs';
import {informe} from './rutas.mjs';
const motor=leerTexto('rutas.mjs','utf8').replace(/^export /gm,'').replaceAll('\r\n','\n');
const base=leerTexto('plantilla.html','utf8').replaceAll('\r\n','\n');
const resultado=informe();
guardar('resultados.json',JSON.stringify(resultado,null,2)+'\n');
guardar('aula.html',base.replace('/* MOTOR */',()=>motor));
