const R='/home/rd/Desktop/proba/';
const idx=require(R+'server/exercises/index.js');
const runner=require(R+'server/exercises/runner.js');
const lr=require(R+'server/services/execution/local-runner.js');
(async()=>{
 for(const lang of ['algo','sql']){
  const list=idx.listExercises().filter(e=>e.language===lang);
  const hit=[];let err=0;
  for(const e of list){let ok=0;const tl=e.tests.slice(0,runner.MAX_TESTS);
   for(let i=0;i<tl.length;i++){const r=await lr.run({language:lang,code:e.starter,stdin:tl[i].stdin});
     if(!r.ok&&r.data&&/indisponible|Impossible/.test(r.data.stderr||r.data.message||''))err++;
     const out=r.data&&r.data.stdout||'';
     if(r.ok && runner.matchOutputs(out,tl[i].expected,tl[i],e))ok++;}
   if(ok)hit.push(e.id+':'+ok+'/'+tl.length+(ok&&e.tests[0]?'':''));}
  console.log(lang,'exercices',list.length,'starter validant >=1 test:',hit.length,hit.join(' '),'| erreurs moteur',err);
 }
 process.exit(0);
})();
