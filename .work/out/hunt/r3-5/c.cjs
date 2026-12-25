const D=__dirname+'/'
module.exports = async ({ open }) => { let p = await open('scene:dates',{theme:'dark',width:900,height:1100,nogl:true}); await p.waitForTimeout(500)
 const say=async(id,t)=>{await p.waitForTimeout(250);console.log(id,t,'=>',await p.evaluate((id)=>{const e=document.getElementById(id);return e.querySelector('output').textContent+'  shown '+[...e.querySelectorAll('input:not([type=hidden])')].filter(x=>x.offsetWidth).map(i=>i.value||'_').join('|')+' focus '+(e.contains(document.activeElement)?(document.activeElement.getAttribute('aria-label')||document.activeElement.dataset.type):document.activeElement.id||document.activeElement.tagName)+' heard '+e.querySelector('i').textContent.split(' ').slice(-4).join(' ')},id))}
 const typ=async(id,keys,reset)=>{ const ins=p.locator(`#${id} input:not([type=hidden])`); const n=await ins.count(); if(reset) for(let i=0;i<n;i++){ if(await ins.nth(i).isVisible()){await ins.nth(i).focus(); await p.keyboard.press('Backspace');await p.keyboard.press('Backspace');await p.keyboard.press('Backspace');await p.keyboard.press('Backspace')} } await ins.first().focus(); for(const k of keys) await p.keyboard.press(k,{delay:5}); await say(id,keys.map?keys.join(''):keys) }
 const S=(s)=>s.split('')
 await typ('us',S('01052027')); await typ('us',S('1/5/27').concat('Tab'),1); await typ('us',S('1/5/1999'),1); await typ('us',S('2/30/2027'),1); await typ('us',S('1/5/2'),1); await p.locator('#end').focus(); await say('us','left with 2'); 
 await typ('tr',S('05.01.27').concat('Tab')); await typ('tr',S('31.12.2031'),1)
 await typ('sv',S('27-01-05').concat('Tab')); await typ('sv',S('20270105'),1); await typ('ka',S('05.01.27').concat('Tab'))
 await typ('birth',S('1/5/30').concat('Tab')); await typ('birth',S('1/5/2001').concat('Tab'),1)
 await p.locator('#old input').nth(0).focus(); for(const k of S('2')) await p.keyboard.press(k); await say('old','month 2 on 31')
 await p.locator('#old input').nth(2).focus(); for(const k of S('1987')) await p.keyboard.press(k); await say('old','year 1987')
 await p.locator('#reel input').nth(2).focus(); for(const k of S('2031')) await p.keyboard.press(k,{delay:60}); await say('reel','2031'); await p.waitForTimeout(900); await say('reel','later')
 await p.locator('#reel input').nth(2).focus(); for(const k of S('28')) await p.keyboard.press(k,{delay:60}); await p.keyboard.press('Tab'); await p.waitForTimeout(900); await say('reel','28 tab')
 await p.locator('#reel input').nth(0).focus(); for(const k of S('11302024')) await p.keyboard.press(k,{delay:60}); await p.waitForTimeout(900); await say('reel','11302024')
 await typ('r',S('0105202701092027')); await typ('r',S('1/5/27 1/9/27').map(k=>k==' '?'Space':k).concat('Tab'),1); await typ('r',S('1/9/27').concat(S('1/5/27'),'Tab'),1); await typ('rsv',S('270105270109').concat('Tab')); await typ('rsv',S('2027-01-05 2027-01-09').map(k=>k==' '?'Space':k),1)
 await p.screenshot({path:D+'c1.png'}) }
