// opens every trigger of every demo of the family; measures what opened. nogl
const D='glass-split-button-basic glass-split-button-remember glass-phone-input-basic glass-phone-input-form glass-select-basic glass-select-search glass-combobox-basic glass-combobox-async glass-combobox-custom glass-multi-select-basic glass-multi-select-limits glass-date-picker-basic glass-date-picker-time glass-date-range-picker-basic glass-date-range-picker-presets glass-time-picker-basic glass-time-picker-columns glass-time-picker-form glass-color-picker-basic glass-color-picker-form glass-filters-basic glass-filters-fields glass-emoji-picker-basic glass-emoji-picker-reactions glass-popover-basic glass-dropdown-menu-basic glass-dropdown-menu-group glass-dropdown-menu-stretch glass-menu-basic glass-menu-options glass-menu-sides glass-menubar-basic glass-menubar-fold glass-popconfirm-basic glass-popconfirm-rows glass-navigation-menu-basic glass-navigation-menu-navbar glass-breadcrumb-basic glass-breadcrumb-fold glass-breadcrumb-glass glass-toolbar-basic glass-toolbar-fold glass-toolbar-vertical glass-input-group-menu glass-context-menu-basic glass-context-menu-rows'.split(' ')
const M=()=>{const vis=[...document.querySelectorAll('[popover],[data-glass-popup]')].filter(e=>e.offsetWidth&&e.hasAttribute('data-open'));const W=innerWidth,H=innerHeight;return {sw:document.documentElement.scrollWidth-document.documentElement.clientWidth,p:vis.map(e=>{const r=e.getBoundingClientRect();const boxes=[...e.querySelectorAll('*')].filter(b=>/auto|scroll/.test(getComputedStyle(b).overflowY)&&b.scrollHeight>b.clientHeight+2);const wide=[...e.querySelectorAll('*')].filter(b=>/auto|scroll|hidden/.test(getComputedStyle(b).overflowX)&&b.scrollWidth>b.clientWidth+2&&b.clientWidth>30&&getComputedStyle(b).textOverflow!=='ellipsis').map(b=>b.className.toString().slice(0,40)+(b.scrollWidth-b.clientWidth));const bars=[...e.querySelectorAll('[data-visible]')].length;const rows=[...e.querySelectorAll('[role^=option],[role^=menuitem]')].map(x=>x.offsetHeight).filter(Boolean);const cut=[...e.querySelectorAll('*')].filter(x=>x.childElementCount===0&&x.textContent.trim()&&getComputedStyle(x).textOverflow==='ellipsis'&&x.scrollWidth>x.clientWidth+1).map(x=>x.textContent.slice(0,20));return {slot:e.dataset.slot,r:[r.left,r.top,r.width,r.height].map(Math.round).join(','),out:[r.left<0&&'L',r.right>W&&'R',r.top<0&&'T',r.bottom>H&&'B'].filter(Boolean).join(''),scroll:boxes.map(b=>b.scrollHeight+'/'+b.clientHeight).join(' '),bars,rows:[...new Set(rows)].join('|'),wide:wide.join(';'),cut:cut.join(';'),rad:getComputedStyle(e).borderRadius,fs:getComputedStyle(e).fontSize}})}}
module.exports=async({open})=>{
 const [a,b]=(process.env.R||'0,99').split(',').map(Number)
 const o=JSON.parse(process.env.O||'{"theme":"dark"}')
 for(const d of D.slice(a,b)){
  const p=await open(d,{nogl:true,...o})
  const T='[data-stage] :is([aria-haspopup],input[role=combobox],[data-ctx])'
  const n=await p.locator(T).count()
  if(/context/.test(d)){const bx=await p.locator('[data-stage] [data-slot=context-menu-trigger], [data-stage] *').first().boundingBox();await p.locator('[data-stage] svg, [data-stage] li').first().click({button:'right',position:{x:40,y:20},timeout:4000}).catch(e=>console.log('ctx',e.message.slice(0,80)));await p.waitForTimeout(700);console.log(d,JSON.stringify(await p.evaluate(M)))}
  for(let i=0;i<Math.min(n,6);i++){
   const t=p.locator(T).nth(i); if(!(await t.isVisible())||!(await t.isEnabled()))continue
   const nm=((await t.getAttribute('aria-label'))||(await t.innerText().catch(()=>''))||'').slice(0,24)
   await t.click({timeout:1500}).catch(e=>console.log(d,i,'CLICK FAIL',e.message.slice(0,100)))
   await p.waitForTimeout(800)
   const m=await p.evaluate(M); console.log(d,i,JSON.stringify(nm),m.sw?'PAGEWIDE'+m.sw:'',m.p.map(x=>JSON.stringify(x).replace(/"/g,'')).join('\n      '))
   await p.keyboard.press('Escape');await p.waitForTimeout(260)
   const left=await p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].filter(e=>e.offsetWidth).length); if(left){console.log('   STILL OPEN after Esc',left);await p.keyboard.press('Escape');await p.waitForTimeout(260)}
  }
  await p.context().close()
 }}
