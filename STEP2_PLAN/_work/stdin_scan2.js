const fs=require('fs'),path=require('path');
const root='/home/rd/Desktop/proba';
const sel=/^(cas|q|question)\s*:\s*(\d+|exemple)$|^(critere|cle|ligne|lignes):/i;
const res={atelier:{}, chapitres:{}};
function walk(d,cb){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(['node_modules','dist','.git','vendor','assets'].includes(e.name))continue;const p=path.join(d,e.name);if(e.isDirectory())walk(p,cb);else if(e.name.endsWith('.html'))cb(p);}}
const tot={};
walk(root,p=>{const rel=path.relative(root,p);const top=rel.split('/')[0];
 if(top.startsWith('AUDIT')||top.startsWith('STEP2')||top==='public'||top==='tools')return;
 const h=fs.readFileSync(p,'utf8');
 const re=/<div class="lab"[^>]*?data-lab([\s\S]*?)>\s*(?:<script|<div)/g;let m;
 while((m=re.exec(h))){const a=m[1];const lang=(/data-language="([^"]*)"/.exec(a)||[])[1];if(lang!=='analyse')continue;
  const st=/data-stdin="([^"]*)"/.exec(a);const kind=path.basename(p)==='atelier.html'?'atelier':'other';
  const v=st?st[1]:null;const cls=v===null||v===''?'vide':(sel.test(v.trim())?'selecteur':'pollue');
  const k=kind+':'+cls;tot[k]=(tot[k]||0)+1;
  if(kind==='atelier'&&cls==='pollue'){(tot.list=tot.list||[]).push(top)}
 }});
console.log(JSON.stringify(tot,null,1));
