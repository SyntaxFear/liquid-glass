import {PAGES} from '/home/user/liquid-glass/src/docs/content.ts'
// numbers, code words and keys the English has and the Turkish has not, and the other way
const num=(s)=>{ s=s.replace(/`[^`]*`/g,' '); return (s.match(/\d+(?:[.,:]\d+)*/g)??[]).map(x=>x.replace(/[.,]/g,'.')).sort() }
const W={bir:1}
const words={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twenty:20}
const tr={bir:1,iki:2,üç:3,dört:4,beş:5,altı:6,yedi:7,sekiz:8,dokuz:9,on:10,yirmi:20}
const code=(s)=>(s.match(/`[^`]*`/g)??[]).sort()
const keys=(s)=>(s.match(/Escape|Enter|Tab\b|Backspace|Delete|Home|End\b|Page Up|Page Down|Shift|Ctrl|Alt|[←→↑↓⌘]|F\d+/g)??[]).filter((x,i,a)=>a.indexOf(x)===i).sort()
const dif=(a,b)=>{const c=[...b],o=[];for(const x of a){const i=c.indexOf(x);if(i<0)o.push(x);else c.splice(i,1)}return[o,c]}
let n=0
const chk=(slug,where,t)=>{ if(!t||typeof t==='string')return; n++; for(const [nm,f] of [['num',num],['code',code],['keys',keys]]){const[a,b]=dif(f(t.en),f(t.tr)); if(a.length||b.length)console.log(`${slug} | ${where} | ${nm} | en only: ${a.join(' ')} | tr only: ${b.join(' ')}`)}
 const r=t.tr.length/t.en.length; if(t.en.length>60&&(r<.6||r>1.7))console.log(`${slug} | ${where} | LEN ${r.toFixed(2)}`)
 const s=(x)=>x.replace(/\b(e\.g|vs|z\.B|vb)\./g,'').split(/[.!?:;](?:\s|$)/).filter(x=>x.trim()).length; if(Math.abs(s(t.en)-s(t.tr))>1)console.log(`${slug} | ${where} | SENT ${s(t.en)} ${s(t.tr)}`)}
for(const p of PAGES){chk(p.slug,'desc',p.description);chk(p.slug,'sig',p.signature);p.blocks.forEach((b,i)=>{if(b.type==='props')b.rows.forEach(r=>chk(p.slug,r.name,r.description));else if(b.type==='list')b.items.forEach((x,j)=>chk(p.slug,`list${i}.${j}`,x));else if(b.type==='when'){for(const k in b)if(Array.isArray(b[k]))b[k].forEach((x,j)=>chk(p.slug,`when.${k}${j}`,x));else chk(p.slug,'when.'+k,b[k])}else chk(p.slug,b.type+i,b.text)})}
console.log(n)
