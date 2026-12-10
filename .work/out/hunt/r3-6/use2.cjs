process.env.BARS='1'
const D=__dirname+'/', only=process.env.ONLY?.split(',')
const T0=Date.now(); const log=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1),...a)
const F=(p)=>p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.textContent.slice(0,40))})
const o={theme:'dark',width:900,height:760}
module.exports=async({open})=>{
 let p;const part=async(n,d,f,x={})=>{if(only&&!only.includes(n))return;try{p=await open(d,{...o,...x});p.setDefaultTimeout(40000);await f();}catch(e){log('ERR',n,e.message.slice(0,220));}await p?.context().close()}
 const theme=(t)=>p.evaluate(t=>document.documentElement.dataset.theme=t,t)
 const pic=(n)=>p.screenshot({path:D+'g-'+n+'.png'})
 await part('code','glass-code-block-tabs',async()=>{
  const h=()=>p.evaluate(()=>[...document.querySelectorAll('[data-stage] pre')].map(e=>Math.round(e.closest('.not-prose').getBoundingClientRect().height)).join())
  log(await h());for(const n of ['npm','yarn','pnpm']){await p.getByText(n,{exact:true}).first().click();await p.waitForTimeout(60);const a=await h();await p.waitForTimeout(500);log(n,a,await h())}
 },{nogl:true})
 await part('lb','glass-lightbox-basic',async()=>{
  const b=p.locator('[data-stage] button');await b.nth(1).click();for(let i=0;i<4;i++){await p.waitForTimeout(90);await pic('lb-in'+i)}await p.waitForTimeout(700);await pic('lb-open');await p.keyboard.press('ArrowRight');await p.waitForTimeout(900);await theme('light');await p.waitForTimeout(500);await pic('lb-light');await p.keyboard.press('Escape');await p.waitForTimeout(120);await pic('lb-out');await p.waitForTimeout(1100);await pic('lb-home');log('focus',await p.evaluate(()=>document.activeElement.querySelector('img')?.alt));await b.nth(0).click();await p.waitForTimeout(60);await p.keyboard.press('Escape');await p.waitForTimeout(1300);log('open after quick',await p.evaluate(()=>!!document.querySelector('[data-slot=dialog-content]')),await p.evaluate(()=>[...document.querySelectorAll('[data-stage] img')].map(i=>getComputedStyle(i).visibility+getComputedStyle(i).opacity).join()))
 },{nogl:true})
 await part('emoji','glass-emoji-picker-basic',async()=>{await p.locator('[data-stage] button').last().click();await p.waitForTimeout(1200);await pic('em-dark');await theme('light');await p.waitForTimeout(900);await pic('em-light')})
 await part('prompt','glass-prompt-input-basic',async()=>{
  await p.locator('textarea').click();await p.keyboard.type('Which way to Batumi, by the coast or over the pass? '.repeat(4));await p.getByRole('button',{name:/Fast/}).click();await p.waitForTimeout(1100);await pic('pr-dark');await theme('light');await p.waitForTimeout(800);await pic('pr-light')
 })
 await part('quest','glass-questionnaire-basic',async()=>{await p.getByText('Two of us').click();await p.waitForTimeout(200);await pic('q-a');await p.waitForTimeout(900);await theme('light');await p.waitForTimeout(700);await pic('q-b')})
 await part('video','glass-video-player-basic',async()=>{await p.getByRole('button',{name:/options|speed/i}).first().click();await p.waitForTimeout(1100);await pic('v-menu');await theme('light');await p.waitForTimeout(600);await pic('v-light')})
}
