// Uso: node inyectar.js <app/index.html> [más archivos...]
// Copia tarjetas-datos.js entre /*TARJETAS:INICIO*/ y /*TARJETAS:FIN*/. En la primera pasada
// (sin marcas) sustituye los bloques antiguos: tramites (MUNS, NEC, NEC_LBL, NEC_SIN) o ideakey (const TRM=).
const fs=require('fs'),path=require('path');
const datos=fs.readFileSync(path.join(__dirname,'tarjetas-datos.js'),'utf8').trimEnd();
const bloque='/*TARJETAS:INICIO (generado: no editar aquí, ver tarjetas-datos.js)*/\n'+datos+'\n/*TARJETAS:FIN*/';
for(const f of process.argv.slice(2)){
  let t=fs.readFileSync(f,'utf8');
  const re=/\/\*TARJETAS:INICIO[\s\S]*?\/\*TARJETAS:FIN\*\//;
  if(re.test(t)){t=t.replace(re,()=>bloque)}
  else{
    const L=t.split('\n');
    const esTr=L.some(l=>l.startsWith('const NEC={'));
    if(esTr){
      const quita=['const NEC=','const NEC_LBL=','const NEC_SIN='];
      const iM=L.findIndex(l=>l.startsWith('const MUNS='));
      if(iM<0)throw new Error('sin MUNS en '+f);
      const dest=L.map((l,i)=>quita.some(q=>l.startsWith(q))?null:l);
      dest[iM]=bloque+'\nconst {NEC,NEC_LBL,NEC_SIN,MUNS}=TARJ;';
      t=dest.filter(l=>l!==null).join('\n');
    }else{
      const iT=L.findIndex(l=>l.startsWith('const TRM={'));
      if(iT<0)throw new Error('sin TRM en '+f);
      L[iT]=bloque;t=L.join('\n');
    }
  }
  fs.writeFileSync(f,t);console.log('ok',f);
}
