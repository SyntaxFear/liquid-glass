const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const ids='glass-split-button-remember,glass-phone-input-basic,glass-multi-select-basic,glass-date-range-picker-presets,glass-time-picker-columns,glass-time-picker-basic,glass-color-picker-basic,glass-filters-fields,glass-emoji-picker-basic,glass-menu-options,glass-popconfirm-rows,glass-navigation-menu-basic,glass-toolbar-basic,glass-breadcrumb-glass'.split(',')
module.exports=async({open,browser})=>{const f=[]
 for(const [n,o] of [['rtl',{dir:'rtl',width:640,height:620}],['phone',{phone:true}]])for(const id of ids){const p=await open(id,{theme:'dark',nogl:true,...o,deviceScaleFactor:1});const T=p.locator('[data-stage] :is([aria-haspopup],input[role=combobox],[data-slot=navigation-menu-trigger])')
  try{await T.nth(/filters/.test(id)?2:0).click({timeout:5000});await p.waitForTimeout(800);const q=`${__dirname}/${n}-${id}.png`;await p.screenshot({path:q});f.push([n+' '+id.slice(6),q])}catch(e){console.log(id,e.message.slice(0,150))} await p.context().close()}
 await L.montage(browser,__dirname+'/S-rtl.png',5,390,f.filter(x=>/^rtl/.test(x[0])));await L.montage(browser,__dirname+'/S-phone.png',7,280,f.filter(x=>/^phone/.test(x[0])))
}
