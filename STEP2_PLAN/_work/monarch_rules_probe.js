// Sonde lecture seule : rejoue les regex Monarch actuelles (code-lab.js:310-318) sur une liste de lexèmes.
const kw=/\b(algorithme|algo|variables?|var|debut|fin|tableau|fonction|finfonction|retourner|renvoyer|si|alors|sinon|finsi|pour|de|a|à|pas|faire|finpour|tantque|tant|que|fintantque|repeter|répéter|jusqua|jusqu|lire|afficher|ecrire|écrire|et|ou|non|mod|div|vrai|faux|sortirdeboucle|entier|reel|réel|chaine|chaîne|booleen|booléen|caractere|caractère)\b/i;
const op=/(<-|:=|==|!=|<>|<=|>=|[=<>+\-*/%&])/;
const id=/[a-zA-Z_À-ɏ][\wÀ-ɏ]*/;
const tok=w=>{const k=kw.exec(w); if(k&&k.index===0&&k[0].length===w.length)return 'keyword';
  const o=op.exec(w); if(o&&o.index===0&&o[0].length===w.length)return 'operator';
  const i=id.exec(w); if(i&&i.index===0&&i[0].length===w.length)return 'identifier'; return '(aucun)';};
// [lexème, token attendu]
const want=[['Écrire','keyword'],['Répéter','keyword'],['Début','keyword'],['à','keyword'],['Réel','keyword'],['Booléen','keyword'],['Chaîne','keyword'],['Procédure','keyword'],['FinProcédure','keyword'],['Échanger','keyword'],['Selon','keyword'],['FinSelon','keyword'],['SinonSi','keyword'],['Si','keyword'],['FinSi','keyword'],['début','identifier'],['←','operator'],['×','operator'],['−','operator'],['≤','operator'],['≥','operator'],['≠','operator'],['÷','operator'],['<-','operator']];
let bad=0; for(const [w,e] of want){const g=tok(w); if(g!==e)bad++; console.log((g===e?'OK   ':'ECHEC')+' '+JSON.stringify(w).padEnd(15)+' attendu '+e.padEnd(10)+' obtenu '+g);}
console.log(bad+' échecs / '+want.length);
process.exit(bad?1:0);
