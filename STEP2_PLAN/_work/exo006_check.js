const R='/home/rd/Desktop/proba/';
const idx=require(R+'server/exercises/index.js');
const runner=require(R+'server/exercises/runner.js');
const lr=require(R+'server/services/execution/local-runner.js');
(async()=>{
 const an=idx.listExercises().filter(e=>e.language==='analyse');
 let withPipe=0,onlyPipe=0,tests=0, pipeExamples=[];
 for(const e of an) for(const t of e.tests){tests++; if(String(t.expected).includes('||')){withPipe++; const v=String(t.expected).split('||').map(x=>x.trim()).filter(Boolean); if(!v.length){onlyPipe++;pipeExamples.push([e.id,JSON.stringify(t.expected)]);}}}
 console.log('analyse tests',tests,'expected contenant ||',withPipe,'dont aucune variante non vide',onlyPipe,JSON.stringify(pipeExamples.slice(0,5)));
 // starter qui valide >=1 test / tous
 let anyPass=[],allPass=[],firstPass=[];
 for(const e of an){let ok=0;let first=false;const tl=e.tests.slice(0,runner.MAX_TESTS);
  for(let i=0;i<tl.length;i++){const r=await lr.runAnalyse(e.starter,tl[i].stdin);const m=runner.matchOutputs(r.data.stdout,tl[i].expected,tl[i],e);if(m){ok++;if(i===0)first=true;}}
  if(ok)anyPass.push(e.id+':'+ok+'/'+tl.length); if(ok===tl.length)allPass.push(e.id); if(first)firstPass.push(e.id);}
 console.log('analyse: starter validant >=1 test:',anyPass.length,'| tous les tests:',allPass.length,'| test 1:',firstPass.length);
 console.log(anyPass.slice(0,25).join(' '));
 // pipes non echappes dans tableaux HTML generes ? cherche '|' dans cellules <td> des exercices (brief)
 let cells=0;for(const e of idx.listExercises()){for(const m of String(e.brief).matchAll(/<t[dh][^>]*>([^<]*\|[^<]*)<\/t[dh]>/g)){cells++;}}
 console.log('cellules <td>/<th> de brief contenant "|" :',cells);
})();
