// node crawl.cjs <mode> <from> <to>
const S=require('./site.cjs'),fs=require('fs');const [,,mode,from=0,to=999]=process.argv
const o={dark:{},phone:{phone:true},light:{theme:'light'},tr:{locale:'tr-TR'},trphone:{phone:true,locale:'tr-TR'}}[mode]
S.run(async({ctx,url})=>{const c=await ctx({...o,nogl:true});const pre=mode.startsWith('tr')?'/tr':'';const out=fs.createWriteStream(`crawl-${mode}.txt`,{flags:+from?'a':'w'})
const one=async slug=>{const p=await c.newPage();const log=[];p.on('pageerror',e=>log.push('PAGEERR '+e.message.slice(0,250)));p.on('console',m=>/error|warning/.test(m.type())&&!/ERR_FAILED|WebGL/i.test(m.text())&&log.push(m.type()+' '+m.text().slice(0,250)))
p.on('response',r=>r.status()>=400&&log.push(r.status()+' '+r.url()))
await p.addInitScript(()=>{window.__cls=[];new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.value>.002)__cls.push([+e.value.toFixed(4),Math.round(e.startTime),e.sources.slice(0,3).map(s=>{const n=s.node?.nodeType===1?s.node:s.node?.parentElement;return (n?n.tagName+'.'+String(n.className?.baseVal??n.className).slice(0,50)+'|'+(n.closest('figure,[data-tile]')?.querySelector('span.font-mono,.leading-tight')?.textContent||''):'')+' '+[s.previousRect,s.currentRect].map(r=>[r.x,r.y,r.width,r.height].map(Math.round)).join('>')})])}).observe({type:'layout-shift',buffered:true})})
await p.goto(url+pre+'/docs/'+slug,{waitUntil:'load'}).catch(e=>log.push(e.message.slice(0,200)));await p.waitForTimeout(700)
const r=await p.evaluate(async()=>{const res=[];const W=document.documentElement.clientWidth;const sc=document.scrollingElement;
for(let y=0;y<sc.scrollHeight;y+=700){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,60))}
await new Promise(r=>setTimeout(r,300))
if(sc.scrollWidth>W)res.push(`PAGE WIDER ${sc.scrollWidth} > ${W}: `+[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>W+1&&getComputedStyle(e).position!=='fixed').slice(0,4).map(e=>e.tagName+'.'+String(e.className).slice(0,60)).join(' ; '))
for(const e of document.querySelectorAll('main *')){const s=getComputedStyle(e);const bw=e.offsetWidth-e.clientWidth-parseFloat(s.borderLeftWidth)-parseFloat(s.borderRightWidth),bh=e.offsetHeight-e.clientHeight-parseFloat(s.borderTopWidth)-parseFloat(s.borderBottomWidth);if(e.clientWidth&&s.display!=='inline'&&(bw>2&&/auto|scroll/.test(s.overflowY)||bh>2&&/auto|scroll/.test(s.overflowX)))res.push(`BAR ${bw}x${bh} ${e.tagName}.${String(e.className).slice(0,70)} in ${e.closest('.bg-stage')?.closest('.rounded-2xl')?.querySelector('.font-mono')?.textContent}`)}
for(const st of document.querySelectorAll('.bg-stage')){const id=st.closest('.rounded-2xl')?.querySelector('span.font-mono')?.textContent??st.closest('[data-tile]')?.dataset.tile;const k=[...st.children].filter(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).position!=='fixed'});const S=st.getBoundingClientRect();if(!k.length){res.push('EMPTY '+id);continue}
let L=1e9,R=-1e9,T=1e9,B=-1e9;for(const e of k){const r=e.getBoundingClientRect();L=Math.min(L,r.left);R=Math.max(R,r.right);T=Math.min(T,r.top);B=Math.max(B,r.bottom)}
const l=Math.round(L-S.left),ri=Math.round(S.right-R),t=Math.round(T-S.top),b=Math.round(S.bottom-B);const f=[];if(Math.abs(l-ri)>2)f.push('OFFX');if(Math.abs(t-b)>2)f.push('OFFY');if(l<0||ri<0)f.push('OUT');
// content past the stage
let past=null;for(const e of st.querySelectorAll('*')){if(e.tagName==='CANVAS'||e.closest('[aria-hidden=true],svg'))continue;const r=e.getBoundingClientRect();if(r.width&&(r.right>S.right+1||r.left<S.left-1)){let a=e.parentElement,cut=false;while(a&&a!==st){if(getComputedStyle(a).overflowX!=='visible'){cut=true;break}a=a.parentElement}if(!cut&&!past)past=e.tagName+'.'+String(e.className).slice(0,50)+' '+Math.round(r.left-S.left)+'..'+Math.round(r.right-S.left)}}
res.push(`demo ${id} ${Math.round(S.width)}x${Math.round(S.height)} margins ${l},${ri},${t},${b} ${f.join(' ')}${past?' PAST '+past:''}`)}
return {res,cls:window.__cls}})
out.write(`## ${slug}\n${log.map(l=>'LOG '+l+'\n').join('')}${r.res.join('\n')}\n${r.cls.map(x=>'CLS '+JSON.stringify(x)+'\n').join('')}`)
await p.close()}
const L=S.slugs.slice(+from,+to);await Promise.all([0,1,2].map(async()=>{for(let s;s=L.shift();)await one(s)}))
await new Promise(r=>out.end(r));console.log('done')})
