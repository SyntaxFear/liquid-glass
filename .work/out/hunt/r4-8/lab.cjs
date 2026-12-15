const m=require('./lab.json');module.exports=async({open,ok})=>{const K=Object.keys(m);for(let i=0;i<K.length;i+=20){const part=Object.fromEntries(K.slice(i,i+20).map(k=>[k,m[k]]))
const p=await open('sheet&w=380&m='+encodeURIComponent(JSON.stringify(part)),{width:900,height:2000,nogl:true,theme:'dark'})
const r=await p.evaluate((part)=>Object.keys(part).map(id=>{const c=document.querySelector(`[data-xcell="${id}"]`);const e=c.querySelector('[data-error]');const h=c.querySelector('[data-xin]').outerHTML;const all=document.documentElement.innerHTML;return [id,e?'ERR '+e.textContent:'',Object.keys(part[id][0]).filter(k=>!h.includes('ZQ'+k)).join(' ')]}),part)
for(const x of r)if(x[1]||x[2])console.log(x.join(' | '));await p.close()}}
