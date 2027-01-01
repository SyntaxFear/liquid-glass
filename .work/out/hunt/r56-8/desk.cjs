const {drive}=require('./drv.cjs')
module.exports=async({open,ok})=>{const T=!!process.env.TOUCH,K=!!process.env.KEYS;const p=await open('desk/App',{nogl:!process.env.GL,width:T?390:1280,height:T?844:800,touch:T,wait:1800});const n='desk'+(T?'-t':K?'-k':'');const a=drive(p,n);
const tap=(l)=>T?l.tap():K?(l.focus().then(()=>p.keyboard.press('Enter'))):l.click();const b=(x)=>p.getByRole('button',{name:x}).first();
await a('start',async()=>{});
await a('title edit',()=>tap(b(/^edit/i)));await a('bad title',async()=>{await p.keyboard.press('Control+a');await p.keyboard.type('Foxes');await p.keyboard.press('Enter')},900);await a('good title',async()=>{await tap(b(/^edit/i));await p.waitForTimeout(200);await p.keyboard.press('Control+a');await p.keyboard.type('The Ferryman');await p.keyboard.press('Enter')},900);
await a('chapter 2',()=>K?p.getByRole('treeitem',{name:'A letter'}).focus().then(()=>p.keyboard.press('Enter')):tap(p.getByText('A letter',{exact:true})));
await a('write',async()=>{await p.getByRole('textbox',{name:'Translation'}).click();await p.keyboard.type('Sie las den Brief ');await p.keyboard.press('Control+b');await p.keyboard.type('zweimal')});
await a('undo',()=>p.keyboard.press('Control+z'));await a('redo',()=>p.keyboard.press('Control+Shift+z'));
await a('ask, fails',async()=>{await p.getByRole('textbox',{name:/proposal/}).click();await p.keyboard.type('Plain');await p.keyboard.press('Enter')},1100);
await a('ask again',async()=>{await p.getByRole('textbox',{name:/proposal/}).click();await p.keyboard.type('Old');await p.keyboard.press('Enter')},2000);
await a('take?',()=>tap(b('Take this')));await a('keep mine',()=>tap(b('Keep mine')));await a('take',()=>tap(b('Take this')));await a('put in',()=>tap(b('Put it in')));
await a('menu',()=>tap(p.getByText('Book',{exact:true})));await a('empty',()=>tap(p.getByRole('menuitem',{name:/Empty/})));await a('undo toast',()=>tap(p.locator('[data-slot*=toast]').getByText('Undo').first()));
await a('ask and stop',async()=>{await p.getByRole('textbox',{name:/proposal/}).click();await p.keyboard.type('Stop me');await p.keyboard.press('Enter');await p.waitForTimeout(200);await tap(b(/stop/i))},1200);
await a('other chapter',()=>K?p.getByRole('treeitem',{name:'Snow'}).focus().then(()=>p.keyboard.press('Enter')):tap(p.getByText('Snow',{exact:true})));await a('back',()=>K?p.keyboard.press('ArrowUp').then(()=>p.keyboard.press('Enter')):tap(p.getByText('A letter',{exact:true})));
await a('rename',async()=>{const r=p.getByRole('treeitem',{name:'Snow'});await r.focus();await p.keyboard.press('F2');await p.keyboard.type('White night');await p.keyboard.press('Enter')});
await a('dark',()=>p.evaluate(()=>{document.documentElement.dataset.theme='dark'}));
if(!T){await a('handle keys',async()=>{await p.getByRole('separator',{name:/Resize/}).focus();for(let i=0;i<6;i++)await p.keyboard.press('ArrowRight')});await a('send by keys',()=>p.keyboard.press('Control+Shift+e'))}else{await a('menu',()=>tap(p.getByText('Book',{exact:true})));await a('send',()=>tap(p.getByRole('menuitem',{name:/Send/})))}
await a('languages',async()=>{await p.getByRole('dialog').locator('input').first().focus();await p.keyboard.press('ArrowDown')});await a('all',()=>tap(p.getByText(/select all/i).first()));await a('escape',()=>p.keyboard.press('Escape'));if(!(await p.getByRole('dialog').count()))console.log('   the dialog went too');await a('send',()=>tap(p.getByRole('dialog').getByText('Send',{exact:true}).last()),900);
await a('view',()=>tap(p.getByText('View',{exact:true})));await a('no count',()=>tap(p.getByRole('menuitemcheckbox')));await p.done()}
