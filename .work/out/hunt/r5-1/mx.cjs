const fs=require('fs'),T=process.argv[2]
const CT=['block','narrow','row','rowTop','rowNarrow','rowText','col','colTop','colMid','colTall','colEnd','grid2','gridMid','gridAuto','fit','abs','td','dlg','mx']
const C2=['pair358','pair600','label358','label560','gridEnd','gridThree','wrap','inl','btn']
const K=fs.readFileSync(__dirname+'/classes.txt','utf8').trim().split('\n')
const mode=process.env.MODE||'def'
const jobs=mode==='two'?C2.map(c=>[c,'']):mode==='def'?CT.map(c=>[c,'']):['block','row','rowNarrow','colTall','colTop'].flatMap(c=>K.map(k=>[c,k]))
module.exports=async({open})=>{for(const [n,o] of mode!=='cls'?[['wide',{}],['phone',{phone:true}]]:[['wide',{}]]){const res={};const q=[...jobs]
const work=async()=>{const p=await open('mx',{nogl:true,reduced:true,...o});const ids=await p.evaluate(()=>window.ids);const only=process.env.IDS?.split(',')
for(let j;(j=q.shift());){await p.evaluate(([c,k,ids])=>window.show({c,k,ids}),[...j,only||ids]);await p.waitForTimeout(700)
res[j.join('|')]=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll('[data-xcell]')].map(c=>{if(c.querySelector('[data-xerr]'))return [c.dataset.xcell,'ERR '+c.querySelector('[data-xerr]').textContent];const e=c.querySelector('.zz'),b=c.querySelector('[data-xbox]').getBoundingClientRect(),s=c.querySelector('[data-sib]');if(!e)return [c.dataset.xcell,c.querySelector('[data-xerr]')?.textContent??null];const r=e.getBoundingClientRect(),f=x=>Math.round(x*2)/2;return [c.dataset.xcell,[e.offsetWidth??f(r.width),e.offsetHeight??f(r.height),f(r.x-b.x),f(r.y-b.y),f(b.width),f(b.height),s?f(s.getBoundingClientRect().width):0,f(r.right-b.right),f(r.bottom-b.bottom),e.scrollWidth-e.clientWidth]]})))
if(process.env.SHOT)await p.screenshot({path:`${__dirname}/${process.env.SHOT}-${T}-${n}-${j[0]}-${j[1].replace(/\W/g,'_')}.png`,fullPage:true})}
await p.context().close()}
await Promise.all([work(),work()]);fs.writeFileSync(`${__dirname}/mx-${mode}-${T}-${n}.json`,JSON.stringify(res))}}
