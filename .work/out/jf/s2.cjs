const path=require('path'),L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const D=__dirname
module.exports=async({open,ok,browser})=>{
 const themes=(process.env.TH||'light,dark').split(',')
 for(const theme of themes){
 const pics=[]
 const snap=async(p,n)=>{const f=path.join(D,`.t-${theme}-${n}.png`);await p.locator('main > section').first().screenshot({path:f});pics.push([n,f])}
 const jobs=[
  async()=>{const p=await open('glass-field-basic',{theme,width:640});await p.locator('button[type=submit]').click();await p.waitForTimeout(1300);await snap(p,'1field-errors');await p.context().close()},
  async()=>{const p=await open('glass-form-summary',{theme,width:640});await p.locator('button[type=submit]').click();await p.waitForTimeout(1300);await snap(p,'2form-summary');const i=p.locator('input[required]');await i.nth(0).fill('Mina');await i.nth(1).fill('55512');await p.waitForTimeout(900);await p.locator('button[type=submit]').click();await p.waitForTimeout(600);await snap(p,'3form-pending');await p.waitForTimeout(1900);await snap(p,'4form-sent');await p.context().close()},
  async()=>{const p=await open('glass-otp-input-basic',{theme,width:640});await p.locator('input').focus();await p.keyboard.type('482',{delay:60});await p.waitForTimeout(900);await snap(p,'5otp-part');await p.keyboard.type('196',{delay:60});await p.waitForTimeout(1500);await snap(p,'6otp-right');await p.keyboard.press('Backspace');await p.keyboard.type('7');await p.waitForTimeout(1500);await snap(p,'7otp-wrong');await p.context().close()},
  async()=>{const p=await open('glass-password-input-basic',{theme,width:640});await p.locator('button[aria-label="Show password"]').click();await p.waitForTimeout(600);await snap(p,'8pw-shown');await p.locator('input').fill('hello');await p.waitForTimeout(700);await snap(p,'9pw-weak');await p.context().close()},
  async()=>{const p=await open('glass-password-input-rules',{theme,width:640});await p.locator('input[autocomplete=new-password]').click();await p.keyboard.type('noor12');await p.keyboard.press('Enter');await p.waitForTimeout(1000);await snap(p,'10pw-rules');await p.context().close()},
  async()=>{const p=await open('glass-number-input-basic',{theme,width:640});const b=p.locator('button[aria-label="One guest more"]');for(let i=0;i<4;i++){await b.click();await p.waitForTimeout(150)}await p.waitForTimeout(900);await snap(p,'11number-end');await p.context().close()},
  async()=>{const p=await open('glass-input-group-basic',{theme,width:640});await p.locator('input').focus();await p.keyboard.press('Tab');await p.waitForTimeout(400);await snap(p,'12group-focus');await p.keyboard.press('Enter');await p.waitForTimeout(700);await snap(p,'13group-copied');await p.context().close()},
  async()=>{const p=await open('glass-native-select-basic',{theme,width:640});await p.keyboard.press('Tab');await p.waitForTimeout(400);await snap(p,'14native-focus');await p.context().close()},
  async()=>{const p=await open('glass-textarea-basic',{theme,width:640});await p.locator('button[type=submit]').click();await p.waitForTimeout(1200);await snap(p,'15textarea-error');await p.locator('textarea').fill('one\ntwo\nthree\nfour\nfive\nsix');await p.waitForTimeout(900);await snap(p,'16textarea-long');await p.context().close()},
  async()=>{const p=await open('glass-tags-input-invite',{theme,width:640});await p.locator('input[type=text],input:not([type=hidden])').last().click();await p.keyboard.type('nope,');await p.waitForTimeout(1200);await snap(p,'17tags-wrong');await p.context().close()},
 ]
 for(let i=0;i<jobs.length;i+=2)await Promise.all(jobs.slice(i,i+2).map(j=>j().catch(e=>ok('job',false,e.message.slice(0,300)))))
 pics.sort((a,b)=>parseInt(a[0])-parseInt(b[0]))
 await L.montage(browser,path.join(D,`s2-${theme}.png`),6,420,pics)
 }
}
