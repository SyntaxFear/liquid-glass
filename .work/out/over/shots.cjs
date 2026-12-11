// OUT=prefix
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs'),fs=require('fs')
const S={
 cmd:async p=>{await p.locator('[role=combobox]').fill('ex')},
 cmdpage:async p=>{await p.getByText('Change theme').click();await p.waitForTimeout(2000)},
 cmderr:async p=>{await p.locator('[role=combobox]').fill('error');await p.waitForTimeout(3500)},
 dlg:async p=>{await p.locator('main button').first().click();await p.waitForTimeout(3500)},
 ctx:async p=>{await p.locator('[aria-label="Kazbegi, day 3"]').click({button:'right',position:{x:180,y:60}});await p.waitForTimeout(3500);await p.keyboard.press('ArrowDown')},
 ctxrow:async p=>{await p.getByText('Old town').click({button:'right'});await p.waitForTimeout(3500)},
 bar:async p=>{await p.getByRole('menuitem',{name:'File'}).click();await p.waitForTimeout(3500);await p.keyboard.press('ArrowDown')},
 hov:async p=>{await p.locator('[data-glass-hover-link]').first().hover();await p.waitForTimeout(2200)},
 pop:async p=>{await p.locator('main button').first().click();await p.waitForTimeout(3500)},
 tour2:async p=>{await p.getByText('Show me around').click();await p.waitForTimeout(1200);await p.locator('[data-glass-tour-next]').click();await p.waitForTimeout(1500)},
 touri:async p=>{await p.getByText('How do I').click();await p.waitForTimeout(3500)},
 light:async p=>{await p.locator('main button').first().click();await p.waitForTimeout(1800);await p.mouse.move(300,300);await p.mouse.move(310,310);await p.waitForTimeout(300)},
 call:async p=>{await p.getByText('Call Amina').click();await p.waitForTimeout(3500)},
 fold:async p=>{await p.getByLabel('Minimize').first().click();await p.waitForTimeout(3500)},
 tip:async p=>{await p.locator('main button').first().hover();await p.waitForTimeout(1600)},
 none:async()=>{},
}
const [,,,]=process.argv
const list=(process.env.LIST||'').split(' ').filter(Boolean)
L.run(process.env.TREE||'over',async({open,browser})=>{const pics=[];for(let i=0;i<list.length;i+=3)await Promise.all(list.slice(i,i+3).map(async(x,k)=>{const[d,s,...o]=x.split(':');const p=await open(d,{theme:o.includes('dark')?'dark':'light',phone:o.includes('phone'),nogl:o.includes('nogl'),width:760,height:640,...(o.includes('phone')?{}:{deviceScaleFactor:2})});try{await S[s||'none'](p)}catch(e){console.log(x,e.message.slice(0,200))}const f=`${process.env.OUT}.tmp${i+k}.png`;await p.screenshot({path:f});pics[i+k]=[x,f];await p.context().close()}));await L.montage(browser,process.env.OUT,+(process.env.COLS||2),+(process.env.W||700),pics);pics.forEach(([,f])=>fs.rmSync(f))})
