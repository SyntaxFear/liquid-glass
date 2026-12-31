exports.log=(p)=>p.evaluate(()=>{const l=window.log??[];window.log=[];return JSON.stringify(l)})
exports.wide=(p)=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
exports.said=(p)=>p.evaluate(()=>[...document.querySelectorAll('[role=status],[aria-live]')].map(e=>e.textContent).filter(Boolean).join('|'))
exports.act=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.id||e.textContent.slice(0,40))})
