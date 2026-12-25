// Mount, use, take away in the middle: what stays behind? WAYS=plain,click,drag,esc IDS=a,b
const fs=require('fs')
const all=fs.readFileSync('/home/user/liquid-glass/.work/ids.txt','utf8').trim().split(/\s+/)
const part=(process.env.PART??'0/1').split('/').map(Number)
const ids=process.env.IDS?process.env.IDS.split(','):all.filter((_,i)=>i%part[1]===part[0])
const ways=(process.env.WAYS??'plain,click,drag,esc').split(',')
const INIT=()=>{
  const L=window.L=new Map(),add=EventTarget.prototype.addEventListener,rem=EventTarget.prototype.removeEventListener
  const name=(t)=>t===window?'window':t===document?'document':t===document.documentElement?'html':t===document.body?'body':t===window.visualViewport?'vv':(typeof MediaQueryList!=='undefined'&&t instanceof MediaQueryList)?'mql':(window.FontFaceSet&&t instanceof FontFaceSet)?'fonts':null
  const opt=(o)=>(typeof o==='boolean'?o:!!o?.capture)
  EventTarget.prototype.addEventListener=function(type,fn,o){const n=name(this??window);if(n&&fn){const k=n+' '+type+' '+opt(o);let s=L.get(k);if(!s)L.set(k,s=new Map());let per=s.get(fn);if(!per)s.set(fn,per=new Set());per.add(n==='mql'?this:0);if(typeof o==='object'&&o){if(o.signal)add.call(o.signal,'abort',()=>s.delete(fn));if(o.once){add.call(this??window,type,()=>s.delete(fn),{capture:opt(o),once:true})}}s.stack??=new Map();s.stack.set(fn,new Error().stack.split('\n').slice(2,5).join(' | ').replace(/http\S+?assets\//g,''))}return add.call(this??window,type,fn,o)}
  EventTarget.prototype.removeEventListener=function(type,fn,o){const n=name(this??window);if(n&&fn){const s=L.get(n+' '+type+' '+opt(o));s?.delete(fn)}return rem.call(this??window,type,fn,o)}
  window.I=new Map();const si=window.setInterval,ci=window.clearInterval;window.setInterval=(f,t,...a)=>{const i=si(f,t,...a);I.set(i,t+' '+new Error().stack.split('\n').slice(2,4).join('|').replace(/http\S+?assets\//g,''));return i};window.clearInterval=(i)=>{I.delete(i);return ci(i)}
  window.rafs=0;const r=window.requestAnimationFrame;window.requestAnimationFrame=(f)=>{window.rafs++;window.lastRaf=f.name+' '+new Error().stack.split('\n').slice(2,4).join('|').replace(/http\S+?assets\//g,'');return r(f)}
  window.refs=[]
  window.state=()=>({html:[...document.documentElement.attributes].map(a=>a.name+'='+a.value).join(';'),body:[...document.body.attributes].map(a=>a.name+'='+a.value).join(';'),kids:[...document.body.children].map(e=>e.tagName+'#'+e.id+'.'+[...e.attributes].map(a=>a.name).join(',')).sort().join(' '),root:document.getElementById('root').outerHTML.split('>')[0],over:getComputedStyle(document.documentElement).overflow+'/'+getComputedStyle(document.body).overflow+'/'+getComputedStyle(document.body).pointerEvents+'/'+getComputedStyle(document.documentElement).cursor+'/'+getComputedStyle(document.body).userSelect})
  window.count=()=>{const o={};for(const[k,s]of L){if(s.size)o[k]=s.size}return o}
}
module.exports=async({ok,browser,open})=>{
  const ctx=browser.newContext.bind(browser);browser.newContext=async(o)=>{const c=await ctx(o);await c.addInitScript(INIT);return c}
  const p=await open('life',{nogl:!process.env.GL,width:900,height:760,theme:'light',wait:500}),cdp=await p.context().newCDPSession(p)
  const gc=async()=>{for(let i=0;i<2;i++){await cdp.send('HeapProfiler.collectGarbage');await p.waitForTimeout(30)}}
  for(const id of ids)for(const way of ways){
    try{
    p.errs.length=0
    await p.evaluate(async(id)=>{await load(id);refs.length=0;window.k0=undefined;scrollTo(0,0)},id)
    let base,cnt
    const N=process.env.N??3
    for(let k=0;k<+N;k++){
      if(k===1){await p.waitForTimeout(400);base=await p.evaluate(()=>state());cnt=await p.evaluate(()=>({c:count(),i:I.size}));}
      await p.evaluate(()=>{mount();refs.length=Math.min(refs.length,window.k0??1e9);window.k0??=refs.length});await p.waitForTimeout(way==='plain'?[30,250,10][k%3]:350)
      if(way!=='plain'){
        const t=await p.evaluate((way)=>{const vis=(e)=>{const b=e.getBoundingClientRect();return b.width>4&&b.height>4&&b.top<740&&b.top>=0};const s=document.querySelector('[data-stage]');
          const sel=way==='drag'?'[data-sortable-handle],[role=slider],[role=separator][tabindex],canvas.touch-none,[draggable=true],[data-sortable-row],[role=switch],[data-slot*=thumb],[data-drawer-no-drag]':'button:not([disabled]),[role=combobox],[role=button],input,textarea,a[href],[role=group][tabindex]'
          let e=[...s.querySelectorAll(sel)].find(vis)??(way==='drag'?[...s.querySelectorAll('button,input')].find(vis):null);if(way!=='drag'){const c=[...s.querySelectorAll('[aria-haspopup],[role=combobox]')].find(vis);if(c)e=c}
          if(!e){return null}const b=e.getBoundingClientRect();return[b.left+Math.min(b.width/2,60),b.top+b.height/2,s.dataset.stage.includes('context')]},way)
        if(t){
          if(way==='drag'){await p.mouse.move(t[0],t[1]);await p.mouse.down();await p.mouse.move(t[0]+12,t[1]+9);await p.mouse.move(t[0]+30,t[1]+22);await p.waitForTimeout(k%2?20:160)}
          else{await p.mouse.move(t[0],t[1]);await p.mouse.click(t[0],t[1],{button:t[2]?'right':'left'});await p.waitForTimeout(way==='esc'?600:[90,300,20][k%3]);if(way==='esc'){await p.keyboard.press('Escape');await p.waitForTimeout(60)}}
        }
      }
      await p.evaluate(()=>unmount());if(way==='drag'){await p.mouse.move(400,600);await p.waitForTimeout(30);await p.mouse.up()}
      await p.waitForTimeout(100)
    }
    await p.waitForTimeout(700)
    const end=await p.evaluate(()=>({s:state(),c:count(),i:[...I.values()],n:I.size}))
    const f=[];for(const k in base)if(k!=='root'&&base[k]!==end.s[k])f.push(`${k}: ${base[k]} -> ${end.s[k]}`)
    const clean=/style="[^"]*(overflow|pointer|padding)|inert|aria-hidden/;if(clean.test(end.s.html+end.s.body+end.s.root)||/hidden|clip|none/.test(end.s.over))f.push('left: '+JSON.stringify(end.s))
    for(const k in end.c)if(!k.startsWith('body ')&&end.c[k]>(cnt.c[k]??0))f.push(`listener ${k} ${cnt.c[k]??0}->${end.c[k]} `+await p.evaluate((k)=>[...L.get(k).keys()].slice(-1).map(fn=>L.get(k).stack.get(fn))[0],k))
    if(end.n>cnt.i)f.push('interval '+end.i.join(' ; '))
    await p.evaluate(()=>{rafs=0});await p.waitForTimeout(300);const r=await p.evaluate(()=>[rafs,window.lastRaf]);if(r[0]>3)f.push('frames go on '+r)
    await p.mouse.click(...await p.evaluate(()=>{outs=0;const b=document.getElementById('out').getBoundingClientRect();return[b.left+10,b.top+8]}));if(!await p.evaluate(()=>outs))f.push('the page is dead')
    if(process.env.MEM){await gc();const a=await p.evaluate(()=>refs.map(r=>r.deref()).filter(e=>e&&!e.isConnected).length);if(a)f.push('kept nodes '+a)}
    const er=[...new Set(p.errs)].map(e=>e.slice(0,250));if(er.length)f.push('console '+er.join(' ## '))
    if(process.env.V)console.log('·',id,way);
    if(f.length)console.log('FAIL',id,way,f.join('\n     '));
    }catch(e){console.log('FAIL threw',id,way,e.message.slice(0,300))}
  }
  console.log('done',ids.length,ways.join())
}
