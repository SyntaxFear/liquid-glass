module.exports=async({open,ok})=>{const p=await open('glass-table-of-contents-long',{nogl:true,width:900,height:600});await p.addStyleTag({content:'body{padding-bottom:1500px}'});await p.locator('[data-stage] nav a').nth(3).hover();
for(let i=0;i<15;i++){await p.mouse.wheel(0,200);await p.waitForTimeout(150)}
console.log(await p.evaluate(()=>{const o=[];let e=document.querySelector('nav a');while(e&&e!==document.body){const c=getComputedStyle(e);if(/auto|scroll|hidden/.test(c.overflowY))o.push([e.tagName,e.className.slice(0,60),c.overflowY,c.overscrollBehaviorY,e.scrollTop,e.clientHeight,e.scrollHeight].join('|'));e=e.parentElement}return o.join('\n')+'\n'+scrollY}));
}
