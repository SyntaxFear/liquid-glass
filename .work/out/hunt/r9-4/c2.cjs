const {run,D}=require('./h.cjs'),lib=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const N='input textarea number password phone otp tags select native combobox multi listbox listboxmany knob color rating date range time choice togglegroup compare signature editor accordion reactions reel filters slider switch checkbox radio'.split(' ')
run(async({each,open,browser})=>{const f=[];for(const n of N){const h=await open('off-'+n,{width:420,height:420});const p=`${D}/pics/off-${n}.png`;await h.p.locator('main').screenshot({path:p});f.push([n,p]);await h.close()}
 await lib.montage(browser,D+'/sheet-off.png',7,230,f)
 await each('off-filters',[{},{phone:true}],async h=>{const b=h.p.getByRole('button',{name:/contains/});await h.press(b,1000);console.log('menu',await h.at('menuitemradio'),await h.at('menuitem'));if(await h.at('menuitemradio')){await h.press(h.p.getByRole('menuitemradio').nth(1),700);console.log('TOLD',await h.p.evaluate(()=>window.log))}const v=h.p.getByRole('button',{name:'a',exact:true});await h.press(v,800);console.log('value pane',await h.at('dialog'))})
})
