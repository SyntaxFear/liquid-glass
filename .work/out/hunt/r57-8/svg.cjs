module.exports=async({open,ok})=>{for(const theme of ['light','dark']){const p=await open('svg/Svg',{nogl:true,quiet:true,theme,width:960,height:1700,wait:600,});
await p.route(/media\/pic/,r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="orange"/></svg>'}));
await p.evaluate(()=>document.querySelectorAll('image').forEach(i=>{const h=i.getAttribute('href');i.setAttribute('href','');i.setAttribute('href',h)}));
await p.waitForTimeout(400);await p.evaluate(()=>snap());await p.waitForTimeout(1200);
const one=async(tag)=>{await p.screenshot({path:`${__dirname}/pic/svg-${tag}.png`});require('fs').writeFileSync(`${__dirname}/pic/svg-${tag}.json`,JSON.stringify(await p.evaluate(()=>[document.querySelector('canvas').getBoundingClientRect().top,...[...document.querySelectorAll('[data-c]')].map(e=>{const r=e.getBoundingClientRect();return[e.dataset.c,r.left,r.top,r.width,r.height]})])))}
await one(theme);
if(theme==='light'){await p.evaluate(()=>brand('#ff0000'));await p.waitForTimeout(300);await p.evaluate(()=>snap());await p.waitForTimeout(700);await one('brand');
await p.evaluate(()=>{document.documentElement.dataset.theme='dark'});await p.waitForTimeout(400);await p.evaluate(()=>snap());await p.waitForTimeout(900);await one('turned')}
await p.done()}}
