const W=(p,t)=>p.waitForTimeout(t)
const nopen=p=>p.evaluate(()=>[...document.querySelectorAll('[popover][data-open]')].filter(e=>e.offsetWidth).length)
// as @testing-library/user-event does: the whole row of events, detail 1, no coordinates (0,0); next one a few ms later
const user=(p,sel)=>p.evaluate((sel)=>{const el=[...document.querySelectorAll(sel)].filter(e=>e.offsetWidth).at(-1);const o={bubbles:true,cancelable:true,composed:true,detail:1,button:0};
 for(const [C,t] of [[PointerEvent,'pointerdown'],[MouseEvent,'mousedown'],[PointerEvent,'pointerup'],[MouseEvent,'mouseup'],[MouseEvent,'click']]){el.dispatchEvent(new C(t,{...o,...(C===PointerEvent?{pointerType:'mouse',pointerId:1,isPrimary:true}:{}),buttons:/down/.test(t)?1:0}));if(t==='mousedown')el.focus()} return el.innerText},sel)
module.exports=async({open,ok})=>{for(const id of ['glass-dropdown-menu-basic','glass-menu-basic','glass-popover-basic','glass-select-basic','glass-dialog-basic','glass-dialog-alert','glass-sheet-basic','glass-popconfirm-basic','glass-combobox-basic']){for(const gap of [30,600]){try{
 const p=await open(id,{nogl:true,theme:'dark'});p.setDefaultTimeout(3000)
 await user(p,/combobox/.test(id)?'[data-stage] [role=combobox]':'[data-stage] [aria-haspopup]');await W(p,gap)
 const s=await user(p,'[popover][data-open] :is([role=menuitem],[role=option]:not([aria-disabled=true]),button),[role=dialog] button,[role=alertdialog] button');await W(p,900)
 const left=await p.evaluate(()=>[...document.querySelectorAll('[popover][data-open],[role=dialog],[role=alertdialog]')].filter(e=>e.offsetWidth&&!/tooltip/.test(e.dataset.slot||'')).length)
 ok(id+' gap '+gap+' pressed "'+(s||'').slice(0,20)+'"',left===0,'still open: '+left);await p.context().close()}catch(e){console.log(id,'ERR',e.message.slice(0,150))}}}}
