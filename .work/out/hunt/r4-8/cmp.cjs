const P=require('./pages.json').filter(p=>p.group=='components'),{X,U}=require('./types.json')
const clean=s=>s&&s.replace(/^['"`]|['"`]$/g,'')
const rows=[]
for(const p of P){const prefix=p.name;for(const r of p.rows){let comp=p.name,n=r.name.trim();const m=/^([A-Z]\w+) (.+)$/.exec(n);if(m){comp=m[1];n=m[2]}
 for(const q of n.split(/ \/ |, /)){if(!/^[a-z][\w-]*$/.test(q))continue;rows.push({slug:p.slug,comp,prop:q,type:r.type,def:r.def,desc:r.desc,multi:/ \/ |, /.test(n)})}}}
const no=[],un=[],lit=[],dif=[],docmiss=[]
for(const r of rows){const c=X[r.comp];if(!c){no.push(`${r.slug}: ${r.comp} ${r.prop}`);continue}
 const q=c.props[r.prop];if(!q){un.push(`${r.slug}: ${r.comp} ${r.prop}: ${r.type.slice(0,70)}`);continue}
 r.q=q
 const L=[...r.type.matchAll(/'([^']*)'/g)].map(m=>m[1]);if((L.length||q.lits.length>1)&&!r.multi){const a=[...new Set(L)].sort().join(),b=[...q.lits].sort().join();if(a!==b)lit.push(`${r.slug}: ${r.comp} ${r.prop} docs ${r.type} | real ${q.t.slice(0,160)}`)}
 const d=c.defs[r.prop];if(d!==undefined||r.def)if(!r.multi&&clean(d)!==clean(r.def))dif.push(`${r.slug}: ${r.comp} ${r.prop} docs default ${r.def} | code ${d&&d.slice(0,80)}`)}
for(const p of P){const comps=new Set([p.name,...rows.filter(r=>r.slug==p.slug).map(r=>r.comp)]);for(const c of comps)if(X[c])for(const [k,q] of Object.entries(X[c].props))if(q.own&&k!=='className'&&!rows.some(r=>r.slug==p.slug&&r.prop==k&&(r.comp==c||1))&&!JSON.stringify(p.rows).includes(k))docmiss.push(`${p.slug}: ${c} ${k}: ${q.t.slice(0,60)} ${q.doc.slice(0,60)}`)}
const unused=rows.filter(r=>r.q&&!U[r.comp+'.'+r.prop])
module.exports={rows,unused,X,U}
if(require.main===module){const s=process.argv[2];const o={no,un,lit,dif,docmiss,unused:unused.map(r=>`${r.slug}: ${r.comp} ${r.prop} ${r.type.slice(0,60)} = ${r.def||''}`)};console.log(rows.length,Object.entries(o).map(([k,v])=>k+' '+v.length).join(', '));if(s)console.log(o[s].join('\n'))}
