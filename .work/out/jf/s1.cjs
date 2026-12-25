const path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const D=__dirname
module.exports=async({open,ok,browser})=>{
 const themes=(process.env.TH||'light,dark').split(',')
 for(const theme of themes){
 const pics=[]
 const snap=async(p,n)=>{const f=path.join(D,`.s-${theme}-${n}.png`);await p.locator('main > section').first().screenshot({path:f});pics.push([n,f])}
 const jobs=[
  async()=>{const p=await open('glass-combobox-basic',{theme,width:640});await p.locator('input[role=combobox]').click();await p.waitForTimeout(1500);await snap(p,'1combo-open');await p.keyboard.type('lis');await p.waitForTimeout(900);await snap(p,'2combo-lis');await p.keyboard.press('Enter');await p.waitForTimeout(1300);await snap(p,'3combo-chosen');await p.context().close()},
  async()=>{const p=await open('glass-combobox-async',{theme,width:640});await p.locator('input[role=combobox]').click();await p.keyboard.type('a');await p.waitForTimeout(500);await snap(p,'4async-loading');await p.waitForTimeout(1500);await snap(p,'5async-rows');await p.keyboard.press('Escape');await p.waitForTimeout(500);await p.locator('[role=switch]').click({force:true});await p.locator('input[role=combobox]').click();await p.keyboard.type('n');await p.waitForTimeout(1900);await snap(p,'6async-error');await p.context().close()},
  async()=>{const p=await open('glass-combobox-custom',{theme,width:640});await p.locator('input[role=combobox]').click();await p.waitForTimeout(1500);await snap(p,'7custom-open');await p.keyboard.type('Parking');await p.waitForTimeout(900);await snap(p,'8custom-add');await p.context().close()},
  async()=>{const p=await open('glass-multi-select-basic',{theme,width:640});await p.locator('input[role=combobox]').click();await p.waitForTimeout(1500);await snap(p,'9multi-open');await p.keyboard.press('Escape');await p.waitForTimeout(600);await p.keyboard.press('Backspace');await p.waitForTimeout(400);await snap(p,'10multi-marked');await p.context().close()},
  async()=>{const p=await open('glass-multi-select-limits',{theme,width:640});await p.locator('input[role=combobox]').first().click();await p.waitForTimeout(900);await p.locator('[role=option]').nth(1).click();await p.waitForTimeout(1200);await snap(p,'11multi-max');await p.context().close()},
  async()=>{const p=await open('glass-phone-input-basic',{theme,width:640});await p.locator('button[aria-label^=Country]').click();await p.waitForTimeout(1500);await snap(p,'12phone-open');await p.keyboard.type('ge');await p.waitForTimeout(900);await snap(p,'13phone-ge');await p.context().close()},
  async()=>{const p=await open('glass-tags-input-suggestions',{theme,width:640});await p.locator('input[role=combobox]').click();await p.waitForTimeout(1500);await snap(p,'14tags-open');await p.context().close()},
  async()=>{const p=await open('glass-input-group-menu',{theme,width:640});await p.locator('button[aria-label^=Unit]').click();await p.waitForTimeout(1500);await snap(p,'15group-menu');await p.context().close()},
 ]
 for(let i=0;i<jobs.length;i+=2)await Promise.all(jobs.slice(i,i+2).map(j=>j().catch(e=>ok('job',false,e.message.slice(0,300)))))
 pics.sort((a,b)=>parseInt(a[0])-parseInt(b[0]))
 await L.montage(browser,path.join(D,`s1-${theme}.png`),5,480,pics)
 }
}
