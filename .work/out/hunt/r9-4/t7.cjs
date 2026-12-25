const {run}=require('./h.cjs')
run(async({each})=>{
 await each('glass-context-menu-rows',[{phone:true}],async(h,q)=>{const st=async n=>{const s=await h.state();console.log(n,'focus',s.focus,'menu',await h.at('menu'),await h.p.evaluate(()=>[...document.querySelectorAll('[data-stage] li')].map(l=>l.querySelectorAll('svg').length)))};const m=await h.mid(h.p.getByRole('listitem').nth(0));await st('0');await h.tap({x:m.x,y:m.y},700);await h.wait(900);await st('open');await h.press(h.r('menuitemcheckbox','Done'),500);await st('done');await h.press(h.r('menuitemradio','Car'),500);await st('car');await h.keys('Escape');await h.wait(700);await st('esc');
 await h.tap({x:m.x,y:m.y},700);await h.wait(900);await st('open');await h.press({x:200,y:20},900);await st('out')})
})
