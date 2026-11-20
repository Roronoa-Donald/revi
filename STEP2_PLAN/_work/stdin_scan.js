const fs=require('fs'),path=require('path');
const root='/home/rd/Desktop/proba';
const dirs=fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()&&!['node_modules','dist','.git'].includes(d.name));
const out=[];
for(const d of dirs){const f=path.join(root,d.name,'atelier.html'); if(!fs.existsSync(f)) continue;
 const h=fs.readFileSync(f,'utf8');
 const m=[...h.matchAll(/<div class="lab"[^>]*?data-language="([^"]*)"[^>]*?(?:data-stdin="([^"]*)")?[^>]*>/gs)];
 const lm=[...h.matchAll(/<div class="lab" data-lab([\s\S]*?)>\s*<script/g)];
 for(const x of lm){const a=x[1];const lang=(/data-language="([^"]*)"/.exec(a)||[])[1];const st=/data-stdin="([^"]*)"/.exec(a);
   out.push({course:d.name,lang,stdin:st?st[1]:null});}
}
for(const o of out) console.log(o.course.padEnd(24),String(o.lang).padEnd(10),JSON.stringify(o.stdin===null?null:o.stdin.slice(0,70)), o.stdin? o.stdin.length:'');
