// the accessibility tree at rest and open, and what is wrong in it
const fs=require('fs'),{ids}=require('./run.cjs')
const PROBE=()=>{let k=0;const seen=new Set();for(const e of document.querySelectorAll('[data-stage] [aria-haspopup],[data-stage] [aria-expanded=false],[data-stage] [role=combobox]')){if(!e.getClientRects().length||e.closest('[inert]')||e.disabled)continue;const key=(e.dataset.slot||e.className?.toString().slice(0,60))+e.tagName;if(seen.has(key)||k>3)continue;seen.add(key);e.dataset.probe=k++}return k}
module.exports=async(x)=>{const all={};const L=process.env.IDS?process.env.IDS.split(','):process.env.ALL?fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map(f=>f.slice(0,-4)):ids
 await x.each(L,async(id)=>{const p=await x.page(id,{height:1000});const c=await p.context().newCDPSession(p)
  const snap=async(st)=>{const nodes=(await c.send('Accessibility.getFullAXTree')).nodes,by=new Map(nodes.map(n=>[n.nodeId,n])),out=[]
   const walk=(n,d)=>{if(!n)return;const r=n.role?.value;let dd=d;if(!n.ignored&&r!=='InlineTextBox'&&r!=='none'){out.push([d,r,n.name?.value||'',n.description?.value||'',(n.properties||[]).filter(q=>!/focusable|editable|settable|multiline|root|focused|labelledby|describedby|controls|atomic|relevant|owns/.test(q.name)).map(q=>q.name+'='+q.value.value).join(' ')]);dd=d+1}for(const i of n.childIds||[])walk(by.get(i),dd)}
   walk(nodes[0],0);
   const dom=await p.evaluate(()=>{const o=[];const c={};for(const e of document.querySelectorAll('[id]'))c[e.id]=(c[e.id]||0)+1;for(const k in c)if(c[k]>1)o.push('DUPID '+k)
    for(const a of ['aria-labelledby','aria-describedby','aria-controls','aria-owns','aria-activedescendant','for','aria-errormessage'])for(const e of document.querySelectorAll(`[${a}]`))for(const i of e.getAttribute(a).split(/\s+/))if(i&&!document.getElementById(i)&&!(a==='aria-controls'&&e.getAttribute('aria-expanded')!=='true'))o.push(`DEAD ${a} ${e.dataset.slot||e.tagName} ${i}`)
    const F='a[href],button,input,select,textarea,[tabindex],[contenteditable=true],video[controls],summary'
    for(const e of document.querySelectorAll(F)){if(e.tabIndex<0||e.disabled||e.closest('[inert]')||e.type==='hidden')continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(s.visibility==='hidden'||!e.getClientRects().length)continue;const g=e.closest('[data-ui-sdk-focus-guard],[data-focus-guard]');if(g)continue
     let op=1;for(let q=e;q;q=q.parentElement)op*=+getComputedStyle(q).opacity
     if(e.closest('[aria-hidden=true]')||e.getAttribute('aria-hidden')==='')o.push('TAB-IN-HIDDEN '+e.outerHTML.slice(0,140));else if((op<.02||r.width<3||r.height<3))o.push(`TAB-UNSEEN op${op.toFixed(2)} ${r.width|0}x${r.height|0} `+e.outerHTML.slice(0,140))
     const n=[...e.querySelectorAll(F)].filter(q=>q.tabIndex>=0&&!q.closest('[inert]'));if(/^(A|BUTTON)$/.test(e.tagName)&&n.length)o.push('NESTED '+e.outerHTML.slice(0,100)+' > '+n[0].outerHTML.slice(0,100))}
    const h=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')].map(e=>e.tagName+(e.getAttribute('aria-level')||'')+':'+e.textContent.slice(0,30));if(h.length)o.push('HEAD '+h.join(' / '))
    return o});(all[id]??={})[st]={out,dom}}
  await snap('rest');const n=await p.evaluate(PROBE)
  if(!n){const b=p.locator('[data-stage] button:visible').first();if(await b.count()){await b.hover({timeout:2000}).catch(()=>{});await b.click({timeout:2000}).catch(()=>{});await p.waitForTimeout(700);await snap('press')}}
  for(let i=0;i<n;i++){const l=p.locator(`[data-probe="${i}"]`);try{await l.hover({timeout:2000});await l.click({timeout:2000,...(/context/.test(id)?{button:'right'}:{})});await p.waitForTimeout(600);await snap('open'+i);await p.keyboard.press('Escape');await p.waitForTimeout(400)}catch(e){console.log(id,i,e.message.slice(0,60))}}
  await p.context().close()},4)
 fs.writeFileSync(__dirname+`/ax-${process.env.ALL?'all':'main'}.json`,JSON.stringify(all))}
