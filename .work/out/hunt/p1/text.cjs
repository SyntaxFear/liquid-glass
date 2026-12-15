// Where text stands, at rest: rectangles of fields and words, to compare two trees.
const fs=require('fs')
module.exports=async({open})=>{const res={};for(const w of [390,900])for(const d of process.env.IDS.split(',')){const p=await open(d,{nogl:true,width:w,height:900});
 const f=p.locator('[data-stage] textarea').first(); const long='Words that wrap over several lines, so that the room at the sides counts. '.repeat(+process.env.N||2)
 if(await f.count())await f.fill(long); await p.waitForTimeout(700)
 res[d+w]=await p.evaluate(()=>{const o=[];for(const e of document.querySelectorAll('[data-stage] textarea')){if(e.offsetHeight<5||e.ariaHidden)continue;const c=getComputedStyle(e),b=e.getBoundingClientRect();o.push(['ta',b.left+parseFloat(c.paddingLeft),b.top,b.width-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),b.height,e.scrollHeight].map(v=>typeof v==='number'?+v.toFixed(1):v).join())}
  const it=document.createTreeWalker(document.querySelector('[data-stage]'),4);let n;while(n=it.nextNode()){if(!n.data.trim())continue;const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.width)o.push([n.data.trim().slice(0,24),+b.left.toFixed(1),+b.top.toFixed(1),+b.width.toFixed(1)].join('|'))}
  o.push('page '+document.documentElement.scrollWidth+' '+document.querySelector('[data-stage]').offsetHeight);return o}); await p.context().close()}
 fs.writeFileSync(`${__dirname}/text-${process.env.TREE}.json`,JSON.stringify(res,null,1))}
