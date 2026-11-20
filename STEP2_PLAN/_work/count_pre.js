const fs=require('fs'),path=require('path');
const root='/home/rd/Desktop/proba/b1-algo';
const files=['atelier.html',...fs.readdirSync(root+'/chapitres').filter(f=>f.endsWith('.html')).map(f=>'chapitres/'+f)];
let tot={pas:0,py:0,other:0,pseudoDiv:0,labPy:0};
for(const f of files){
  const s=fs.readFileSync(path.join(root,f),'utf8');
  const lines=s.split('\n');
  let pas=0,py=0,other=0;const det=[];
  const re=/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/g;let m;
  while((m=re.exec(s))){
    const t=m[1].replace(/<[^>]+>/g,'');
    const line=s.slice(0,m.index).split('\n').length;
    if(/\bbegin\b|writeln|readln|:=|\bvar\b|end\./.test(t)){pas++;det.push('P@'+line);}
    else if(/print\(|input\(|\bdef \b|range\(|\bif .*:\s*$/m.test(t)){py++;det.push('Py@'+line);}
    else {other++;det.push('?@'+line);}
  }
  const pd=(s.match(/<div class="pseudo"/g)||[]).length;
  tot.pas+=pas;tot.py+=py;tot.other+=other;tot.pseudoDiv+=pd;
  console.log(f.padEnd(34),'pseudoDiv='+pd,'pascal='+pas,'python='+py,'autre='+other, det.filter(x=>x.startsWith('?')).join(','));
}
console.log(tot);
