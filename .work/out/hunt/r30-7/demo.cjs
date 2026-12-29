// D=<demo>,… ; every demo in use: rest, step, step. Glass light + dark phone, and light without glass.
const L=require('../../../tools/lib.cjs'), fs=require('fs'), path=require('path')
const cl=(n,r='button')=>async(p)=>{await p.getByRole(r,typeof n==='object'&&!(n instanceof RegExp)?n:{name:n}).first().click()}
const type=(s)=>async(p)=>p.keyboard.type(s,{delay:30}), key=(k)=>async(p)=>p.keyboard.press(k)
const S={
 'country-picker-form':[cl('Order'),cl('Send it to','combobox'),async(p)=>{await p.keyboard.type('ger');await p.keyboard.press('Enter')},cl('Order')],
 'country-picker-several':[cl('Countries you have been to','combobox'),async(p)=>{await p.keyboard.type('fra');await p.keyboard.press('Enter')},key('Escape')],
 'booking-slots-form':[cl('Book'),cl(/6:30|18:30|6 places/,'option'),cl('Book')],
 'tree-table-files':[async(p)=>p.getByText('Photos',{exact:true}).click(),async(p)=>{await p.waitForTimeout(1200)},async(p)=>p.getByText('Letters',{exact:true}).click(),async(p)=>{await p.waitForTimeout(1200)}],
 'lock-screen-basic':[async(p)=>{await p.getByRole('slider').focus();await p.keyboard.press('End')},cl('Lock')],
 'lock-screen-code':[cl('Lock the page'),async(p)=>{await p.getByRole('slider').focus();await p.keyboard.press('End')},async(p)=>{await p.waitForTimeout(500);await p.keyboard.type('1111')},async(p)=>{await p.waitForTimeout(900);await p.keyboard.type('2468')},async(p)=>{await p.waitForTimeout(900)}],
 'weather-card-basic':[], 'weather-card-glass':[async(p)=>p.getByText('Nairobi').first().click(),async(p)=>p.getByText('Sapporo').first().click()],
 'barcode-scanner-basic':[cl('Start the camera'),async(p)=>p.waitForTimeout(2500)], 'barcode-scanner-list':[cl('Start the camera'),async(p)=>p.waitForTimeout(2500)], 'barcode-scanner-field':[cl('Scan'),async(p)=>p.waitForTimeout(1500)],
 'masked-input-basic':[async(p)=>{await p.locator('input:not([type=hidden])').first().click();await p.keyboard.type('ab12')}], 'masked-input-kinds':[async(p)=>{await p.locator('input:not([type=hidden])').nth(2).click();await p.keyboard.type('122')}], 'masked-input-form':[cl('Save'),async(p)=>{await p.locator('input:not([type=hidden])').first().click();await p.keyboard.press('End');await p.keyboard.type('89')},cl('Save')],
 'calculator-basic':[cl({name:'7',exact:true}),cl('Times'),cl({name:'8',exact:true}),cl('Equals')], 'calculator-field':[cl('Work out'),async(p)=>{for(const n of ['Times','2','Equals'])await p.getByRole('button',{name:n,exact:true}).click()},async(p)=>p.waitForTimeout(3000),key('Escape')], 'calculator-tape':[cl({name:'7',exact:true}),cl('Plus'),cl({name:'8',exact:true}),cl('Equals')],
 'hotspot-basic':[async(p)=>p.locator('[data-glass-hotspot] button').first().click(),key('Escape')], 'hotspot-list':[async(p)=>p.locator('[data-glass-hotspot] button').first().click(),key('Escape')],
 'viewer-360-basic':[async(p)=>{const b=await p.getByRole('slider').boundingBox();await p.mouse.move(b.x+60,b.y+100);await p.mouse.down();await p.mouse.move(b.x+160,b.y+100,{steps:5})},async(p)=>p.mouse.up()], 'viewer-360-sides':[cl('Stop turning')],
 'control-center-basic':[async(p)=>p.locator('[data-glass-pick]').first().click()], 'control-center-popover':[cl(/on|dark/),async(p)=>p.getByRole('button',{name:/Kitchen/}).click()],
 'dock-basic':[async(p)=>p.locator('[data-glass-dock-tile]').nth(2).hover(),async(p)=>p.locator('[data-glass-dock-tile]').nth(1).click()], 'dock-apps':[async(p)=>p.locator('[data-glass-dock-tile]').first().click(),async(p)=>p.mouse.move(2,2)],
 'font-picker-basic':[async(p)=>p.getByRole('combobox').click(),async(p)=>{await p.keyboard.type('mono')},key('Enter')], 'font-picker-fetched':[async(p)=>p.getByRole('combobox').click(),key('Escape')],
}
require('../../../tools/lib.cjs').run('main', async ({open,ok,browser})=>{
  for (const d of process.env.D.split(',')) { const pics=[]; const T0=Date.now()
    for (const [n,o] of [['gl light',{theme:'light'}],['gl dark phone',{theme:'dark',phone:true}],['no light',{theme:'light',nogl:true}]]) {
      const p=await open('glass-'+d,{...o,deviceScaleFactor:1}); const t=o.nogl?500:1400; let i=0; const shot=async(x)=>{const f=path.join(__dirname,`.d-${d}-${n.replace(/ /g,'')}-${i++}.png`);await p.screenshot({path:f});pics.push([`${d} ${n} ${x}`,f])}
      await shot('rest'); for (const [j,s] of S[d].entries()) { try{ await s(p) } catch(e){ ok(`${d} ${n} step ${j}`,false,e.message.slice(0,200)) } await p.waitForTimeout(t); await shot('step '+(j+1)) }
      const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth); if(w>0) console.log(d,n,'wider by',w)
      await p.context().close() }
    await L.montage(browser,path.join(__dirname,`demo-${d}.png`),S[d].length+1,S[d].length>3?380:460,pics); pics.forEach(([,f])=>fs.rmSync(f,{force:true})); console.log('done',d,Date.now()-T0) }
})
