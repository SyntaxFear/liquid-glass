const {rows,X}=require('./cmp.cjs');const m={};const fs=require('fs')
const src=fs.readFileSync('reg.body','utf8');const ids=[...src.matchAll(/^  ([A-Z]\w+): \(p\) =>.*$/gm)].map(x=>[x[1],x[0]])
for(const [id,l] of ids){const comp=(/<(Glass\w+|Switch|Checkbox|RadioGroup|RangeSlider|Progress)\b[^<]*?\{\.\.\.p\}/.exec(l)||[])[1];if(!comp||!X[comp])continue
 const v={};for(const r of rows)if(r.comp===comp&&/abel$|^(empty|placeholder|announcement|note|summary|title|description|hint|other|menuLabel|suffix|prefix|unit)$/.test(r.prop)){const t=X[comp].props[r.prop]?.t||'';if(/=>/.test(t))v[r.prop]='$f'+r.prop;else if(/string|ReactElement/.test(t))v[r.prop]='ZQ'+r.prop;}
 if(Object.keys(v).length)m[id]=[v]}
fs.writeFileSync('lab.json',JSON.stringify(m));console.log(JSON.stringify(m).length)
