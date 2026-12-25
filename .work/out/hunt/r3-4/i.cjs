const o=__dirname+'/',fs=require('fs')
module.exports=async({open,ok})=>{
 let p=await open('mob',{theme:'dark',nogl:true,width:800,height:700})
 const top=()=>p.evaluate(()=>({y:scrollY,bar:Math.round(document.querySelector('header [data-glass-host]').getBoundingClientRect().top),fab:Math.round(document.querySelector('button[aria-label=Yaz],[data-slot*=floating] button')?.getBoundingClientRect().width??-1)}))
 await p.mouse.move(400,400);console.log(await top());for(let i=0;i<6;i++){await p.mouse.wheel(0,80);await p.waitForTimeout(60)}await p.waitForTimeout(600);console.log('down',await top());await p.screenshot({path:o+'hd.png'});for(let i=0;i<2;i++){await p.mouse.wheel(0,-80);await p.waitForTimeout(60)}await p.waitForTimeout(600);console.log('up',await top())
 await p.context().close()
 // overflow of every demo, phone
 const ids=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').map(f=>f.replace('.tsx','')).filter(f=>/^glass-(navbar|sidebar|navigation-menu|menubar|tabs|tab-bar|breadcrumb|pagination|stepper|toolbar|floating-action-button|table-of-contents|scroll-area|resizable-panels|accordion|collapsible|card|separator|marquee|carousel)-/.test(f))
 p=await open(ids[0],{phone:true,nogl:true,theme:'dark'})
 const u=p.url();let n=0
 for(const w of [360]){await p.setViewportSize({width:w,height:740});for(const dir of ['ltr','rtl'])for(const d of ids){await p.goto(u.replace(/d=[^&]*/,'d='+d).replace(/dir=\w*/,'dir='+dir));await p.waitForSelector('[data-stage] > *',{state:'attached'});await p.waitForTimeout(330);n++;const r=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('[data-stage] *')].filter(e=>e.children.length===0&&e.textContent.trim()&&getComputedStyle(e).overflowX!=='visible'&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).textOverflow!=='ellipsis'&&e.clientWidth>4).map(e=>e.textContent.slice(0,30)).slice(0,4).join('/')]);if(r[0]>0||r[1])console.log(w,dir,d,r)}}
 console.log(n,'pages')
}
