module.exports=async({open,browser,url})=>{const D='/home/user/liquid-glass/.work/out/hunt/10/';
const FIX=`if (box === page) for (let own = el.parentElement; own && own !== page; own = own.parentElement) if (own.scrollHeight > own.clientHeight && /auto|scroll/.test(getComputedStyle(own).overflowY)) return;\n`;
for(const fix of [false,true]) for(const d of ['glass-navbar-bar','glass-navbar-basic','glass-navbar-fold','glass-navigation-menu-navbar','glass-floating-action-button-extended','glass-floating-action-button-basic']){
 const c=await browser.newContext({viewport:{width:900,height:620}});const p=await c.newPage();let hits=0
 if(fix)await p.route('**/*.js',async r=>{const res=await r.fetch();let t=await res.text();t=t.replace(/(if \(!el \|\| !box \|\| el\.contains\(box\)\) return;\s*)(?=if \(box !== page\))/g,(m)=>(hits++,m+FIX));await r.fulfill({response:res,body:t})})
 await p.goto(`${url}index.html?d=glass-separator-basic,glass-separator-basic,glass-separator-list,${d},glass-separator-basic&theme=light`);await p.waitForSelector(`[data-stage="${d}"] > *`);await p.waitForTimeout(1500);
 const st=()=>p.evaluate((d)=>{const s=document.querySelector(`[data-stage="${d}"]`),h=s.querySelector('header');if(h)return {away:getComputedStyle(h.firstElementChild).translate,h:Math.round((h.querySelector('[data-glass-host]')??h.firstElementChild).getBoundingClientRect().height)};return [...s.querySelectorAll('button')].map(b=>b.textContent.trim().slice(0,12)+' '+Math.round(b.getBoundingClientRect().width)).join('|')},d)
 const a=await st();await p.mouse.move(8,300);for(let i=0;i<9;i++){await p.mouse.wheel(0,100);await p.waitForTimeout(60)}await p.waitForTimeout(900);const b=await st();
 // now inside its own box
 const r=await p.locator(`[data-stage="${d}"]`).boundingBox();await p.mouse.move(r.x+r.width/2,Math.min(560,Math.max(60,r.y+r.height*0.6)));for(let i=0;i<4;i++){await p.mouse.wheel(0,60);await p.waitForTimeout(60)}await p.waitForTimeout(700);const e=await st();
 console.log(fix?'FIXED':'now  ',hits,d,'at first',JSON.stringify(a),'| page scrolled',JSON.stringify(b),'| own box scrolled',JSON.stringify(e));if(d==='glass-navbar-bar')await p.screenshot({path:D+'nav-'+(fix?'fixed':'now')+'.png'});await c.close()}
}
