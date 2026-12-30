module.exports = async ({ open, ok, settle }) => {
  const O=(process.env.ONLY||'shots').split(','), nogl=!process.env.GL
  const log=(p)=>p.evaluate(()=>{const l=window.log.slice();window.log.length=0;return l.join(' ; ')})
  const start=async(o={})=>{ const p=await open('app/App',{nogl,width:1100,height:900,...o}); await p.getByRole('textbox',{name:'Email'}).fill('ana@lanterna.ge'); await p.getByRole('textbox',{name:'Email'}).press('Enter'); await p.getByRole('button',{name:'Lanterna apps'}).waitFor(); await settle(p,900); await log(p); return p }
  const go=async(p,s)=>{ await p.evaluate(s=>location.hash='/'+s,s); await settle(p,1200) }
  const foc=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.ariaLabel||e.textContent||'').slice(0,60)})
  const said=(p)=>p.evaluate(()=>[...document.querySelectorAll('[role=status],[role=alert]')].map(e=>e.textContent).filter(Boolean).join(' | '))
  const S=(p)=>p.evaluate(()=>[...document.querySelectorAll('[data-seat][aria-checked=true]')].map(e=>e.dataset.seat+(e.ariaDisabled?'x':'')).join())
  const all={ open, ok, settle, log, start, go, foc, said, S }
  for(const o of O) { console.log('== '+o); await require('./acts.cjs')[o](all) }
}
