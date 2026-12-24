process.env.BARS='1'
const T=process.env.TAG
module.exports=async({open})=>{
 const nm=async(w)=>{const p=await open('glass-navigation-menu-basic',{theme:'dark',phone:true,nogl:true});if(w!==390){await p.setViewportSize({width:w,height:844});await p.waitForTimeout(300)}
  console.log(T,w,JSON.stringify(await p.evaluate(()=>{const u=document.querySelector('nav ul');const r=u.getBoundingClientRect();return {l:r.left,r:r.right,cw:u.clientWidth,sw:u.scrollWidth,mask:u.style.maskImage,items:[...u.children].map(e=>{const t=document.createRange();t.selectNodeContents(e.firstElementChild);const q=e.getBoundingClientRect();return [e.innerText,q.left|0,q.right|0]})}})))
  await p.close()}
 for(const w of [360,390,430])await nm(w)
 const f=await open('glass-floating-action-button-basic',{theme:'dark',nogl:true});console.log(JSON.stringify(await f.evaluate(()=>{const s=document.querySelector('[data-stage]');const li=[...s.querySelectorAll('li')].map(l=>{const r=l.getBoundingClientRect();return [r.top|0,r.bottom|0]});const b=[...s.querySelectorAll('button')].filter(b=>b.offsetWidth).map(b=>{const r=b.getBoundingClientRect();return [b.innerText||b.ariaLabel,r.left|0,r.top|0,r.width|0,r.height|0]});const p=s.firstElementChild.getBoundingClientRect();return {li,b,p:[p.top,p.bottom,p.right]}})))
}
