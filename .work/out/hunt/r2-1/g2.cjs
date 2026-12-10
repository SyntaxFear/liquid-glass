const D=__dirname+'/'
module.exports = async ({ open, ok }) => {
    const p = await open('long&cols=3', { theme: 'dark', width: 1100, height: 1000 })
    await p.addStyleTag({content:'main{max-width:1080px!important}'}); 
    const m=()=>p.evaluate(()=>['tags','rich','sign','input'].map(k=>{const h=[...document.querySelectorAll(`[data-h=${k}] [data-glass-host]`)].pop(),c=h.querySelector('canvas');const r=h.getBoundingClientRect(),q=c?.getBoundingClientRect();return [k,Math.round(r.width),Math.round(r.height),'canvas',q&&Math.round(q.width),q&&Math.round(q.height),c?.width,c?.height,c?.style.cssText].join(' ')}).join('\n'))
    await p.waitForTimeout(500); await p.evaluate(()=>scrollTo(0,9999)); 
    for(const t of [100,1500,4000]){await p.waitForTimeout(t); console.log(t+'\n'+await m()); await p.screenshot({path:D+`g2-${t}.png`})}
}
