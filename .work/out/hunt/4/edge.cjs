module.exports=async({open})=>{for(const [d,w,sel] of [['glass-event-calendar-basic',760],['glass-event-calendar-basic',390],['glass-emoji-picker-basic',390],['glass-emoji-picker-basic',560],['glass-date-picker-basic',390],['glass-date-range-picker-basic',700],['glass-time-picker-columns',420],['glass-hover-card-basic',390],['glass-popconfirm-basic',300],['glass-color-picker-basic',390],['glass-menu-basic',300],['glass-popover-basic',310],['glass-tooltip-basic',300]]){
 const p=await open(d,{nogl:true,width:w,height:700});try{
 await p.evaluate(shift=>{const s=document.querySelector('[data-stage]');s.style.justifyContent='flex-start';s.style.paddingLeft='0'},0)
 const l=await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-stage] [aria-haspopup]')].filter(e=>e.getBoundingClientRect().width>0)[0]||document.querySelector('[data-stage] a,[data-stage] button');e.setAttribute('data-hit','');return 1})
 const h=p.locator('[data-hit]');
 // to the window's left edge
 await p.evaluate(()=>{const e=document.querySelector('[data-hit]');const host=e.closest('[data-glass-host]')||e;let n=document.querySelector('[data-stage]').firstElementChild;const x=host.getBoundingClientRect().x;n.style.marginLeft=(-x+4+parseFloat(getComputedStyle(n).marginLeft||0))+'px'})
;await (/hover|tooltip/.test(d)?h.hover():h.click({timeout:4000}));await p.waitForTimeout(1200)
 console.log(d,w,await p.evaluate(()=>{const e=[...document.querySelectorAll('[data-side]')].filter(e=>e.getBoundingClientRect().height>5)[0];if(!e)return 'none';const r=e.getBoundingClientRect();return JSON.stringify({x:r.x,right:innerWidth-r.right,w:r.width})}))
 }catch(e){console.log('ERR',d,e.message.slice(0,100))}await p.context().close()}}
