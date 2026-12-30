module.exports = async ({ open, ok, settle }) => {
  const phone=process.env.W==='390'
  for (const page of process.env.ONLY.split(',')) for (const theme of (process.env.TH||'light,dark').split(',')) {
    const [w,h]=phone?[390,844]:[1200,900], t=Date.now()
    const p = await open('app/At'+page[0].toUpperCase()+page.slice(1), { width:w, height:h, touch:phone, theme, nogl: !!process.env.NOGL, timeout:60000 })
    await settle(p, page==='docs'?4000:2000)
    await p.screenshot({path:`${__dirname}/p-${page}-${w}-${theme}.png`})
    const H=await p.evaluate(()=>document.documentElement.scrollHeight)
    if(H>h+150){await p.evaluate(()=>scrollTo(0,1e6));await settle(p,1500);await p.screenshot({path:`${__dirname}/p-${page}-${w}-${theme}-b.png`})}
    ok(page+theme,true,Date.now()-t); await p.done()
  }
}
