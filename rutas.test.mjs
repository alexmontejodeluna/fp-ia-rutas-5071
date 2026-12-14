import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {buscar,planos,leer,referencia,universo,informe} from './rutas.mjs';
import {decidir,estimacion} from './solucion.mjs';

test('La ruta directa no minimiza coste',()=>{
  const b=buscar(planos.cruzar,'bfs'),a=decidir(planos.cruzar);
  assert.deepEqual([b.pasos,b.coste,a.pasos,a.coste],[6,30,8,8]);
  assert.equal(estimacion(14,leer(planos.cruzar)),6);
});
test('Desconexión, extremos adyacentes y ausencia de diagonales',()=>{
  assert.equal(decidir(planos.cerrado).accion,'revisar plano');
  assert.equal(decidir(['SG']).coste,1);
  assert.equal(decidir(['S#','#G']).coste,null);
});
test('Rechaza planos y estimaciones sin sentido',()=>{
  for(const p of [[],['SSG'],['S'],['S0G'],['S.','G'],['S?G'],['SGG'],['SG',null]])
    assert.throws(()=>leer(p));
  assert.throws(()=>buscar(['SG'],'astar',()=>NaN));
  assert.throws(()=>buscar(['SG'],'inventado'));
});
test('Los 2.187 mapas son distintos y cada ruta devuelta es transitable',()=>{
  const claves=new Set();
  for(const filas of universo()){
    claves.add(filas.join(''));
    const m=leer(filas),opt=referencia(filas);
    for(const k of ['bfs','ucs','astar']){
      const r=buscar(filas,k);
      assert.equal(r.coste===null,opt===null);
      if(k!=='bfs')assert.equal(r.coste,opt);
      if(opt===null){assert.deepEqual(r.ruta,[]);continue}
      assert.equal(r.ruta[0],m.inicio);
      assert.equal(r.ruta.at(-1),m.fin);
      let coste=0;
      for(let j=1;j<r.ruta.length;j++){
        assert.ok(m.vecinos(r.ruta[j-1]).includes(r.ruta[j]));
        coste+=m.coste(r.ruta[j]);
      }
      assert.equal(r.coste,coste);
      if(k==='bfs')assert.equal(r.pasos,referencia(filas.map(f=>f.replaceAll('4','.'))));
    }
  }
  assert.equal(claves.size,2187);
});
test('Una estimación exagerada permite un resultado subóptimo',()=>{
  const p=['...','S4G','###'];
  assert.equal(buscar(p).coste,4);
  assert.equal(buscar(p,'astar',(i,m)=>5*m.h(i)).coste,5);
});
test('Consistencia de la heurística, incluso en los desvíos',()=>{
  for(const p of [...Object.values(planos),...universo()]){
    const m=leer(p);
    assert.equal(estimacion(m.fin,m),0);
    for(let i=0;i<m.plano.length;i++) if(m.plano[i]!=='#') {
      assert.equal(m.h(i),estimacion(i,m));
      for(const j of m.vecinos(i))assert.ok(m.h(i)<=m.coste(j)+m.h(j));
    }
  }
});
test('El informe distribuido coincide con los resultados y el guion',()=>{
  const r=informe();
  assert.deepEqual(r,JSON.parse(read('resultados.json','utf8')));
  assert.deepEqual(Object.values(r.resumen),[2187,361,1826,75,1826,1826,958,868,0]);
  for(const p of Object.values(planos))assert.equal(decidir(p).coste,referencia(p));
});
test('El HTML es autónomo y su JavaScript compila',()=>{
  const html=read('aula.html','utf8');
  assert.doesNotMatch(html,/https?:|fetch\(|\/\* MOTOR/);
  new Function(html.split('<script>')[1].split('</script>')[0]);
});
