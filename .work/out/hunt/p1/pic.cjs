const {montage}=require('../../../tools/lib.cjs')
const S={
 menu340:['glass-menu-basic',{height:340},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click();await p.waitForTimeout(1500);await p.mouse.move(350,120);await p.mouse.wheel(0,20)}],
 popover230:['glass-popover-basic',{height:230},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click();await p.waitForTimeout(1500);await p.mouse.move(350,120);await p.mouse.wheel(0,20)}],
 select340:['glass-select-search',{height:340},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click();await p.waitForTimeout(1500);await p.mouse.move(350,250);await p.mouse.wheel(0,40)}],
 color420:['glass-color-picker-basic',{height:420},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click();await p.waitForTimeout(1500);await p.mouse.move(350,150);await p.mouse.wheel(0,40)}],
 color:['glass-color-picker-basic',{},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click()}],
 filters:['glass-filters-basic',{},async p=>{const c=p.locator('[data-stage] [role=toolbar] [aria-haspopup=dialog]').first();await c.click()}],
 textarea:['glass-textarea-basic',{},async p=>{await p.locator('[data-stage] textarea').first().fill('A line of words that is long enough to reach the end of the box.\n'.repeat(9));await p.locator('[data-stage] textarea').first().hover();await p.mouse.wheel(0,10)}],
 prompt:['glass-prompt-input-basic',{},async p=>{const t=p.locator('[data-stage] textarea').first();await t.fill('A line of words that is long enough to reach the end of the box, and then a good deal further than that.\n'.repeat(9));await t.hover();await p.mouse.wheel(0,10)}],
 timeline:['glass-timeline-row',{width:480},async p=>{await p.locator('[data-stage] ol').first().hover();await p.mouse.wheel(60,0)}],
 nav:['glass-navigation-menu-basic',{width:360},async p=>{}],
 search:['glass-search-basic',{width:390},async p=>{await p.locator('[data-stage] input').first().click();await p.keyboard.type('a')}],
 tour:['glass-tour-basic',{height:300},async p=>{await p.locator('[data-stage] button').last().click();await p.waitForTimeout(1500);await p.mouse.move(350,120)}],
 calendar:['glass-date-picker-basic',{},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click()}],
 unit:['glass-input-group-menu',{},async p=>{await p.locator('[data-stage] [aria-haspopup]').first().click()}],
 toolbar:['glass-toolbar-basic',{},async p=>{await p.locator('[data-stage] [aria-haspopup=menu]').first().click()}],
 cal:['glass-calendar-basic',{},async p=>{}],
}
module.exports=async({open,ok,browser})=>{const files=[];for(const n of process.env.S.split(','))for(const theme of (process.env.TH||'light,dark').split(',')){const [d,o,f]=S[n];const p=await open(d,{theme,width:700,height:620,...o});try{await f(p)}catch(e){ok(n,false,e.message.slice(0,200))}await p.waitForTimeout(2300);const file=`${__dirname}/p-${n}-${theme}.png`;await p.screenshot({path:file});files.push([n+' '+theme,file]);await p.context().close()}
 await montage(browser,`${__dirname}/m-${process.env.M}.png`,+process.env.C||4,480,files)}
