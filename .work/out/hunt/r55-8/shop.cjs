const {drive}=require('/home/user/liquid-glass/.work/out/hunt/r55-8/drv.cjs')
module.exports=async({open,ok})=>{const T=process.env.TOUCH==='1',K=process.env.KEYS==='1',H=process.env.HALF;const p=await open('shop/App',{nogl:!process.env.GL,theme:process.env.THEME,width:T?390:1280,height:T?800:900,touch:T,wait:1700,quiet:!process.env.LOUD});const a=drive(p,'shop'+(T?'-t':K?'-k':'')+(H||''));
const c=async(l)=>{l=l.first();if(K){await l.focus();await p.keyboard.press('Enter')}else if(T)await l.tap();else await l.click()};const b=(n,x=true)=>p.getByRole('button',{name:n,exact:x});const k=async(...x)=>{for(const y of x){await p.keyboard.press(y);await p.waitForTimeout(110)}};
const nav=async(n)=>{if(T){await b(/sidebar|menu/i,false).first().tap();await p.waitForTimeout(700)}await c(p.getByRole('link',{name:n}))}
await a('start',async()=>{})
if(H!=='2'){
await a('print jams',()=>c(b('Print the first')),1300)
await a('it is out',()=>c(b('It is out')),900)
await a('print',()=>c(b(/Print the first|Stopped/,false)),2600)
await a('sort',async()=>{const h=p.getByRole('button',{name:/Move|Reorder|Drag/}).first();await h.focus();await k('Space','ArrowDown','Space')},700)
await a('take out',()=>c(b(/^Take out/,false)),700)
await a('undo',()=>c(b('Undo')),700)
await a('menu',async()=>{const l=p.getByText('Plan of the yard').first();if(K){await p.getByRole('button',{name:'Take out Plan'}).focus();await p.keyboard.press('Shift+F10')}else if(T){const q=await l.boundingBox();const s=await p.context().newCDPSession(p);await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:q.x+20,y:q.y+8}]});await p.waitForTimeout(800);await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else await l.click({button:'right'})},700)
await a('print next',()=>c(p.getByRole('menuitem',{name:'Print it next'})),700)
await a('find',async()=>{const f=p.getByRole('combobox',{name:/Find/}).first();await f.focus();await p.keyboard.type('pos')},900)
await a('find go',async()=>{await k('ArrowDown','Enter')},900)
await a('find nothing',async()=>{await p.getByRole('combobox',{name:/Find/}).first().focus();await p.keyboard.type('zzz')},600)
await a('find clear',()=>k('Escape','Escape'),600)
await a('crop',()=>c(b('Cut a picture')),1000)
await a('crop keys',async()=>{await k('Tab','ArrowRight','ArrowRight')},400)
await a('add',()=>c(b('Add it')),1400)
await a('upload',()=>p.locator('input[type=file]').first().setInputFiles([{name:'x.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64')}]),1200)
await a('esc',()=>k('Escape'),800)
}
if(H!=='1'){
await a('paper',()=>nav('Paper'),1100)
await a('page 3',()=>c(T?b(/Next/,false):b(/^(Page )?3$/,false)),1100)
await a('swipe/arrow',async()=>{const q=await p.getByText('Blue card').first().boundingBox();if(K){await p.getByRole('group',{name:/2|3/}).first().focus().catch(()=>{});await k('ArrowRight')}else{await p.mouse.move(640,q.y);await p.mouse.down();for(let i=1;i<10;i++)await p.mouse.move(640-i*25,q.y);await p.mouse.up()}},1200)
await a('printer',()=>nav('Printer'),1000)
await a('one side',()=>c(p.getByRole('radio',{name:'One side'})),500)
await a('darker',async()=>{await p.getByRole('slider',{name:/Darkness/}).focus();await k('ArrowRight','End')},600)
await a('colour',()=>c(p.getByRole('switch')),500)
await a('tray',async()=>{await c(p.getByRole('combobox').or(b(/Tray 1/,false)));await p.waitForTimeout(600);await p.getByRole('option',{name:/Tray 2/}).first()[T?'tap':'click']()},600)
await a('network',()=>c(b('Network')),700)
await a('show key',()=>c(b(/Show/,false)),500)
await a('ink',()=>c(b('Ink')),700)
await a('off',async()=>{const s=p.getByRole('slider',{name:/Slide to/}).first();await s.scrollIntoViewIfNeeded();await s.focus();await k('End')},1700)
await a('queue off',()=>nav('Queue'),900)
await a('fold sidebar',()=>c(b(/sidebar/i,false)),700)
await a('dark',()=>p.evaluate(()=>{document.documentElement.dataset.theme='dark'}),500)}
await p.done()}
