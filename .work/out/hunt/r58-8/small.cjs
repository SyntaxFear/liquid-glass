module.exports=async({open,ok})=>{
const only=process.env.ONLY||'RKN'
if(only.includes('R')){const p=await open('small/Reset',{nogl:true,quiet:false,wait:800})
const I=(n)=>p.getByRole('combobox',{name:n});const vals=async()=>[await I('To').inputValue(),await I('Late').inputValue(),await I('Mine').inputValue()];const send=async()=>{await p.getByText('Send').click();await p.waitForTimeout(200);return p.locator('output').textContent()}
await p.waitForTimeout(1200);ok('late name there',(await vals()).join()==='Amsterdam,Lisbon,Oslo',(await vals()).join())
await I('To').click();await p.keyboard.type('Lis');await p.keyboard.press('Enter');await p.waitForTimeout(300);ok('picked Lisbon',(await vals())[0]==='Lisbon',(await vals()).join())
await p.getByText('Reset').click();await p.waitForTimeout(400);ok('reset: back',(await vals()).join()==='Amsterdam,Lisbon,Oslo',(await vals()).join());ok('reset: sent',/"to","AMS"/.test(await send()),await send())
for(const k of ['To','Late','Mine']){await I(k).click();await p.keyboard.press('Control+A');await p.keyboard.press('Delete');await p.keyboard.press('Tab');await p.waitForTimeout(300)}
ok('emptied',(await vals()).join()===',,',(await vals()).join());ok('sent empty',!/AMS"\],\["late","LIS|OSL/.test(await send()),await send())
await p.getByText('Reset').click();await p.waitForTimeout(400);ok('reset after emptied',(await vals()).slice(0,2).join()==='Amsterdam,Lisbon',(await vals()).join());ok(' sent',/"to","AMS".*"late","LIS"/.test(await send()),await send())
await I('To').click();await p.keyboard.type('xyz');await p.getByText('Reset').click();await p.waitForTimeout(400);ok('reset while typing',(await vals())[0]==='Amsterdam',(await vals()).join())
// a name that changes from outside while the caret is in it, then typing
await I('Mine').click();await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent==='outside').click());await p.waitForTimeout(300);ok('from outside',(await vals())[2]==='Athens',(await vals()).join())
await p.keyboard.press('End');await p.keyboard.press('Backspace');await p.waitForTimeout(200);ok('edit',(await vals())[2]==='Athen',(await vals()).join())
// backspace each letter
for(let i=0;i<6;i++)await p.keyboard.press('Backspace');await p.keyboard.press('Tab');await p.waitForTimeout(300);ok('by letters',(await vals())[2]==='',(await vals()).join())
await p.done()}
if(only.includes('K')){const p=await open('small/Kiosk',{nogl:true,wait:800,height:900});const v=()=>p.evaluate(()=>document.querySelector('main input').value)
await p.getByText('Keys',{exact:true}).click();await p.waitForTimeout(900);for(const k of ['a','b'])await p.locator(`[data-glass-key=${k}]`).click();await p.waitForTimeout(200);ok('target behind a sheet',(await v())==='ab',await v()+' inert:'+await p.evaluate(()=>!!document.querySelector('main input').closest('[inert]')))
await p.keyboard.press('Escape');await p.waitForTimeout(600);await p.getByText('Window').click();await p.waitForTimeout(600);await p.getByLabel('Note').last().click().catch(()=>{});await p.keyboard.type('x');await p.getByText('Keyboard',{exact:true}).click();await p.waitForTimeout(500);await p.locator('[data-glass-key=q]').last().click();await p.waitForTimeout(200);ok('field in a floating window',(await p.locator('textarea[aria-label=Note]').inputValue())==='xq',await p.locator('textarea[aria-label=Note]').inputValue());await p.done()}
if(only.includes('N')){const p=await open('small/News',{nogl:true,wait:800,height:1000});const n=()=>p.locator('[data-glass-item-row]:not([inert])').count();const a=await n()
await p.locator('[data-glass-item-row]').nth(1).hover();await p.locator('[data-glass-item-row]').nth(1).getByRole('button').last().click();await p.waitForTimeout(400);console.log(await p.getByRole('menuitem').allTextContents());await p.getByRole('menuitem',{name:/read/i}).click();await p.waitForTimeout(900);ok('marking one read does not unfold all',(await n())===a,`${a} -> ${await n()}`);await p.screenshot({path:__dirname+'/pic/news57.png'});await p.done()}}
