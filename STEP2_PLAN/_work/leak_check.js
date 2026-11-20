const path='/home/rd/Desktop/proba/';
const idx=require(path+'server/exercises/index.js');
const langs=require(path+'server/services/execution/languages.js');
const all=idx.listExercises();
console.log('total',all.length);
const byLang={},byCourseLang={};
for(const e of all){byLang[e.language]=(byLang[e.language]||0)+1;}
console.log(JSON.stringify(byLang));
// leak
let leaks=[];const keys=new Set();
for(const e of all){const c=idx.toClient(e);Object.keys(c).forEach(k=>keys.add(k));
 const s=JSON.stringify(c);
 for(const f of ['"tests"','"solution"','"hidden"']) if(s.includes(f)) leaks.push([e.id,f]);
 if(c.tests||c.solution||c.hidden) leaks.push([e.id,'field']);
 (c.examples||[]).forEach((x,i)=>{ if('expected' in x) leaks.push([e.id,'examples['+i+'].expected',e.language]); });
 // is client example expected equal to a hidden test expected?
 if(e.language!=='analyse'){ const hid=new Set((e.tests||[]).map(t=>String(t.expected).trim()));
   (c.examples||[]).forEach((x,i)=>{ if(x.expected!==undefined && hid.has(String(x.expected).trim())) leaks.push([e.id,'example==hidden',i]); }); }
}
console.log('client keys',[...keys].join(','));
const grp={};leaks.forEach(l=>{grp[l[1]]=(grp[l[1]]||0)+1});console.log('leaks by kind',JSON.stringify(grp));
console.log('analyse examples with expected:',leaks.filter(l=>l[2]==='analyse').length);
console.log(JSON.stringify(leaks.filter(l=>l[1].startsWith('example')&&l[2]!=='analyse').slice(0,5)));
// analyse example shape
const an=all.filter(e=>e.language==='analyse');console.log('analyse count',an.length, JSON.stringify(Object.keys(an[0])), JSON.stringify(an[0].examples), JSON.stringify(idx.toClient(an[0]).examples));
// tests with expected in analyse equal to stdin?
