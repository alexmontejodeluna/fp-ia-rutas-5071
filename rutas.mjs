// Alejandro Montejo de Luna · MIT
export const planos = {
  cruzar: ['..#.#..', '.......', 'S.999.G', '..###..', '.......'],
  uniforme: ['..#.#..', '.......', 'S.....G', '..###..', '.......'],
  cerrado: ['..#.#..', '..#....', 'S.#...G', '..###..', '..#....'],
  giro: ['...81.G', '.#....#', '.##..#.', '.3.....', 'S..##..']
};

export function leer(filas) {
  if (!Array.isArray(filas) || !filas.length || typeof filas[0] !== 'string' ||
      !filas.every(f => typeof f === 'string' && f.length === filas[0].length && /^[SG.#1-9]+$/.test(f)))
    throw Error('Se necesita un rectángulo con S, G, puntos, # o costes de 1 a 9.');
  const plano = filas.join('');
  for (const marca of 'SG')
    if (plano.split(marca).length !== 2) throw Error('Usa un único origen S y una única meta G.');
  const ancho = filas[0].length, fin = plano.indexOf('G');
  function vecinos(i) {
    const x = i % ancho;
    return [x < ancho - 1 ? i+1 : -1, i-ancho, i+ancho, x ? i-1 : -1]
      .filter(j => j >= 0 && j < plano.length && plano[j] !== '#');
  }
  const coste = i => plano[i] === '#' ? Infinity : Number(plano[i]) || 1;
  const h = i => Math.abs(i%ancho - fin%ancho) + Math.abs(Math.floor(i/ancho) - Math.floor(fin/ancho));
  return {plano, ancho, inicio: plano.indexOf('S'), fin, vecinos, coste, h};
}

// Los empates se resuelven por orden de inserción (derecha, arriba, abajo, izquierda).
export function buscar(filas, metodo = 'astar', estimar) {
  if (!['bfs','ucs','astar'].includes(metodo)) throw Error('Método no reconocido.');
  const m = leer(filas), heuristica = estimar || m.h;
  const mejor = new Map([[m.inicio,0]]);
  const cola = [], traza = [];
  function insertar(i,g,ruta) {
    const h = metodo === 'astar' ? heuristica(i,m) : 0;
    if (!Number.isFinite(h) || h < 0) throw Error('Estimación inválida.');
    cola.push({i,g,h,f:g+h,ruta});
  }
  insertar(m.inicio,0,[m.inicio]);
  while (cola.length) {
    cola.sort((a,b) => a.f-b.f);
    const {i,g,h,f,ruta} = cola.shift();
    if (mejor.get(i) !== g) continue;
    traza.push({i,g,h,f});
    if (i === m.fin) return {ruta, pasos:ruta.length-1,
      coste:ruta.slice(1).reduce((a,j)=>a+m.coste(j),0), traza};
    for (const j of m.vecinos(i)) {
      const nuevo = g + (metodo === 'bfs' ? 1 : m.coste(j));
      if (nuevo < (mejor.get(j) ?? Infinity)) {
        mejor.set(j,nuevo);
        insertar(j,nuevo,[...ruta,j]);
      }
    }
  }
  return {ruta:[], pasos:null, coste:null, traza};
}

export function* universo() {
  // Centro izquierda y centro derecha fijos. El resto varía en base 3.
  for (let k=0; k<3**7; k++) {
    let v=k;
    const c=()=>{const t='.#4'[v%3]; v=Math.floor(v/3); return t};
    yield [c()+c()+c(), 'S'+c()+'G', c()+c()+c()];
  }
}

// Oráculo independiente para los mapas pequeños. Relajación por coordenadas.
export function referencia(filas) {
  const w=filas[0].length, s=filas.join('');
  const d=Array(s.length).fill(Infinity);
  d[s.indexOf('S')]=0;
  for(let paso=1;paso<s.length;paso++) {
    let cambio=false;
    for(let i=0;i<s.length;i++) for(let j=0;j<s.length;j++) {
      if(s[j]==='#' || Math.abs(i%w-j%w)+Math.abs((i/w|0)-(j/w|0))!==1) continue;
      const candidato=d[i]+(/[1-9]/.test(s[j]) ? parseInt(s[j],10) : 1);
      if(candidato<d[j]) { d[j]=candidato; cambio=true; }
    }
    if(!cambio) break;
  }
  return Number.isFinite(d[s.indexOf('G')]) ? d[s.indexOf('G')] : null;
}

export function informe() {
  const resumen={total:0,sinRuta:0,alcanzables:0,bfsMasCaro:0,astarOptimo:0,ucsOptimo:0,
    astarExtraeMenos:0,astarExtraeIgual:0,astarExtraeMas:0};
  for (const p of universo()) {
    const opt=referencia(p), b=buscar(p,'bfs'), u=buscar(p,'ucs'), a=buscar(p);
    resumen.total++;
    if (opt===null) {
      if ([a,b,u].some(r=>r.coste!==null)) throw Error('Ruta imposible');
      resumen.sinRuta++;
      continue;
    }
    resumen.alcanzables++;
    resumen.bfsMasCaro+=Number(b.coste>opt);
    resumen.astarOptimo+=Number(a.coste===opt);
    resumen.ucsOptimo+=Number(u.coste===opt);
    const delta=a.traza.length-u.traza.length;
    resumen[delta<0?'astarExtraeMenos':delta>0?'astarExtraeMas':'astarExtraeIgual']++;
  }
  const casos={};
  for(const [id,p] of Object.entries(planos)) {
    casos[id]={};
    for(const metodo of ['bfs','ucs','astar']) {
      const {pasos,coste,ruta,traza}=buscar(p,metodo);
      casos[id][metodo]={pasos,coste,ruta,extracciones:traza.length};
    }
  }
  return {resumen,casos};
}
