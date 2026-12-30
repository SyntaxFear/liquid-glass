module.exports = async ({ open, ok, settle }) => {
  for (const [w,lang] of [[390,'en'],[390,'sm'],[1000,'en']]) { const p=await open('lyr/Talk',{width:w,height:844,touch:w<500,nogl:true,lang})
    for (const [i,name] of [[1,'160 letters'],[2,'280 letters'],[4,'short after long']]) { await p.evaluate((t)=>window.set(t),i*10+1); await settle(p,1500)
      const m=await p.evaluate(()=>{const l=document.querySelector('[aria-current]');let b=l;while(b&&!(b.scrollHeight>b.clientHeight+2&&/auto|scroll/.test(getComputedStyle(b).overflowY)))b=b.parentElement;const r=document.createRange();r.selectNodeContents(l);const x=r.getBoundingClientRect(),a=b.getBoundingClientRect();return {top:Math.round(x.top-a.top),bottom:Math.round(a.bottom-x.bottom),high:Math.round(x.height),box:Math.round(a.height)}})
      ok(`${w} ${lang==='sm'?'sm':'md'} ${name}: its beginning is in sight`, m.top>=16, JSON.stringify(m)); if(i===2) await p.screenshot({path:`${__dirname}/ly-${w}-${lang}${process.env.PATCH?'-fix':''}.png`}) }
    await p.done() }
}
