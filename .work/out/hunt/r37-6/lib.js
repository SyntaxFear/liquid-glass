module.exports = (p, ok, settle) => ({
  got: (n) => p.evaluate((n)=>window.got.filter(g=>!n||g.what===n),n), store: ()=>p.evaluate(()=>window.store),
  step: async (name, fn) => { try { await fn() } catch (e) { ok(name+': ran', false, e.message.slice(0,500)); await p.screenshot({path:__dirname+'/x-'+name+'.png'}) } },
  vis: (t) => p.getByText(t).first().isVisible(),
  focus: () => p.evaluate(()=>{const e=document.activeElement;return `${e.tagName} ${e.getAttribute('role')??''} "${e.getAttribute('aria-label')??e.textContent.slice(0,60)}"`}),
})
