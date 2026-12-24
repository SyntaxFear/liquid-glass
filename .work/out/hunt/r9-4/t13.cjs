const {run}=require('./h.cjs')
run(async({each})=>{
 await each('glass-status-dot-count',{},async h=>{await h.shot('dot0');await h.press(h.b('Close one'),900);await h.shot('dot1')})
 await each('glass-data-table-detail',{},async h=>{const w=()=>h.p.evaluate(()=>[...document.querySelectorAll('thead th')].map(e=>e.innerText.trim()+(e.getBoundingClientRect().width|0)).join());console.log(await w());const s=h.p.getByRole('separator');console.log(await s.evaluateAll(l=>l.map(e=>e.getAttribute('aria-label'))));await s.first().focus();await h.keys('ArrowRight','ArrowRight');console.log(await w());await h.drag(s.first(),60,0);console.log(await w());const m=await h.mid(s.first());await h.p.mouse.dblclick(m.x,m.y);await h.wait(400);console.log(await w())})
})
