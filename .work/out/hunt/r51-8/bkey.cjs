// The booking with keys alone.
const {drive}=require('./drv.cjs')
module.exports=async({open})=>{const p=await open('book/App',{nogl:true,width:1280,height:900});const a=drive(p,'bkey',{nopic:true}),k=(...x)=>async()=>{for(const y of x){y.startsWith('=')?await p.keyboard.type(y.slice(1)):await p.keyboard.press(y);await p.waitForTimeout(250)}}
const to=(re,max=40)=>async()=>{for(let i=0;i<max;i++){const f=await p.evaluate(()=>{const e=document.activeElement;return e.tagName+' '+(e.getAttribute('aria-label')||e.labels?.[0]?.innerText||e.innerText||'')});if(re.test(f))return;await p.keyboard.press('Tab');await p.waitForTimeout(40)}throw Error('not reached '+re)}
await a('tab to city',to(/INPUT Flying/));await a('tbi, enter',k('=tbi','Enter'))
await a('guests',to(/INPUT Guests/));await a('up',k('ArrowUp'))
await a('time',to(/Choose a time|Pick-up/));await a('choose',k('Enter','ArrowDown','ArrowDown','Enter'))
await a('day',to(/^(TD|BUTTON) .*(31|1),? 2027|December 31|January 1/));await a('right enter',k('ArrowRight','ArrowRight','Enter'))
await a('cabin',to(/Standard/));await a('down',k('ArrowDown'))
await a('next',to(/BUTTON Next/));await a('enter',k('Enter'))
await a('phone',to(/INPUT Phone/));await a('number',k('=555123456'))
await a('names',to(/INPUT Names/));await a('two',k('=Ana','Enter','=Luka','Enter'))
await a('note',to(/TEXTAREA/));await a('words',k('=Hello','Shift+Enter','=there'))
await a('next',to(/BUTTON Next/));await a('enter',k('Enter'))
await a('extras',to(/INPUT Extras/));await a('pick two',k('ArrowDown','ArrowDown','Enter','ArrowDown','Enter','Escape'))
await a('budget',to(/Budget/));await a('up',k('ArrowRight'))
await a('colour',to(/Luggage|color/i));await a('open',k('Enter'));await a('esc',k('Escape'))
await a('next',to(/BUTTON Next/));await a('enter',k('Enter'))
await a('tile',to(/^BUTTON Travellers/));await a('space',k('Space'))
await a('book',to(/BUTTON Book/));await a('enter',k('Enter'),1800)
await a('email',to(/INPUT Email/));await a('fill, enter',k('=ana@x.ge','Tab','Tab','=longenough'))
await a('18',to(/^(BUTTON|INPUT) .*18$/));await a('space, enter',k('Tab','Enter'),1800);await a('code',k('=123456'),2000)
await a('book',to(/BUTTON Book/));await a('enter',k('Enter'),1500);await a('try again',to(/^BUTTON Try again/));await a('enter',k('Enter'),1500)
await p.done()}
