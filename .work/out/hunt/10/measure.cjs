// facts for the report: Progress vs ProgressCircle on a Turkish page
module.exports=async({open,ok,url})=>{
 for(const d of ['progress','glass-progress-circle-basic','glass-progress-circle-sizes','glass-stat-basic']){
  const p=await open(d,{nogl:true,reduced:true});
  // same page again, in Turkish
  await p.addInitScript(()=>{const s=()=>{if(document.documentElement)document.documentElement.lang='tr'};new MutationObserver(s).observe(document,{childList:true,subtree:true})})
  await p.reload();await p.waitForTimeout(1500);
  console.log(d,await p.evaluate(()=>({lang:document.documentElement.lang,said:[...document.querySelectorAll('[role=progressbar]')].map(e=>e.getAttribute('aria-valuetext')||e.getAttribute('aria-valuenow')),text:document.querySelector('main').textContent.match(/%?\s?\d+[.,]?\d*\s?%?/g)?.slice(0,14),sr:[...document.querySelectorAll('.sr-only')].map(e=>e.textContent).filter(t=>/%/.test(t))})))
  await p.context().close()}
}
