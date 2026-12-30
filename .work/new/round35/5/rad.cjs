module.exports = async ({ open, ok, settle }) => {
  for (const n of ['Mid','Col','Grid','Row']) for (const nogl of [true]) { const p = await open('rad/'+n, { nogl, width: 800, height: 700 }); const b = p.getByRole('button',{name:'Add'}); await b.click(); await settle(p,1200)
    const r = await p.evaluate(()=>{ const c=(e)=>{const b=e.getBoundingClientRect(); return [b.x+b.width/2,b.y+b.height/2]}; const m=[...document.querySelectorAll('[role=menuitem]')].map(c), b=c(document.querySelector('button[aria-haspopup]')); return { b, d: m.map(([x,y])=>Math.round(Math.hypot(x-b[0],y-b[1]))) } })
    ok(`${n}: the actions stand round the button`, Math.max(...r.d) < 130, JSON.stringify(r)); await p.screenshot({ path: __dirname+`/rad-${n}.png` }); await p.done() }
}
