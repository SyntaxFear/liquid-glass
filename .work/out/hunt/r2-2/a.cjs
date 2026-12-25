process.env.BARS='1'
const T=process.env.T||'dark',O={theme:T,width:760,height:620,nogl:!process.env.GLASS}
module.exports=async({open})=>{
 const sc={
 'glass-select-basic':async(p,s)=>{await p.locator('[data-stage] button').first().click();await p.waitForTimeout(900);await s('open')},
 'glass-select-search':async(p,s)=>{await p.locator('[data-stage] button').first().click();await p.waitForTimeout(900);await s('open');await p.keyboard.type('zzz');await p.waitForTimeout(400);await s('none')},
 'glass-combobox-basic':async(p,s)=>{await p.locator('[data-stage] input').first().click();await p.waitForTimeout(900);await s('open');await p.keyboard.type('zzz');await p.waitForTimeout(400);await s('none')},
 'glass-multi-select-basic':async(p,s)=>{await p.locator('[data-stage] input').first().click();await p.waitForTimeout(900);await s('open');await p.keyboard.type('zzz');await p.waitForTimeout(400);await s('none')},
 'glass-multi-select-limits':async(p,s)=>{await p.locator('[data-stage] input').first().click();await p.waitForTimeout(900);for(let i=0;i<5;i++){await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter')}await p.waitForTimeout(500);await s('limit')},
 'glass-filters-basic':async(p,s)=>{await s('rest');await p.locator('[data-stage] button').last().click();await p.waitForTimeout(900);await s('open')},
 'glass-color-picker-basic':async(p,s)=>{await p.locator('[data-stage] button').first().click();await p.waitForTimeout(900);await s('open')},
 'glass-emoji-picker-basic':async(p,s)=>{await p.locator('[data-stage] button').first().click();await p.waitForTimeout(900);await s('open');await p.keyboard.type('zzzq');await p.waitForTimeout(400);await s('none')},
 'glass-combobox-custom':async(p,s)=>{await p.locator('[data-stage] input').first().click();await p.waitForTimeout(900);await p.keyboard.type('zzz');await p.waitForTimeout(400);await s('none')},
 'glass-combobox-async':async(p,s)=>{await p.locator('[data-stage] input').first().click();await p.waitForTimeout(500);await s('load');await p.keyboard.type('zzz');await p.waitForTimeout(1900);await s('none')},
 }
 for(const d of (process.env.D||Object.keys(sc).join()).split(',')){const p=await open(d,O);let last;try{await sc[d](p,async n=>p.screenshot({path:`${__dirname}/a-${T}-${d.replace('glass-','')}-${n}.png`}))}catch(e){console.log(d,e.message.slice(0,200))}await p.context().close()}
}
