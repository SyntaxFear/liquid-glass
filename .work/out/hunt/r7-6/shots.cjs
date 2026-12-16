// SET=<dir> [IDS=a,b] [STATES=old] timeout 110 node ../../../tools/try.cjs <tree> shots.cjs   resumes: what is there is skipped; ends itself after 85 s
const fs=require('fs'),path=require('path'),crypto=require('crypto'),t0=Date.now()
const S=process.env.SET,dir=path.join(__dirname,S);fs.mkdirSync(dir,{recursive:true})
const ids=(process.env.IDS?.split(',')??fs.readFileSync('/home/user/liquid-glass/.work/ids.txt','utf8').split(/\s+/)).filter(x=>x&&x!=='glass-message-scroller-basic')
// how each opens: css of the thing pressed | H: hover it | R: right press | T: write
const B='button:not([disabled])',M='[aria-haspopup=menu]'
const A={'glass-select-basic':'[role=combobox],button','glass-combobox-basic':'input','glass-multi-select-basic':'input','glass-phone-input-basic':'button','glass-dropdown-menu-basic':B,'glass-menu-basic':B,'glass-context-menu-basic':'R','glass-menubar-basic':'[role=menuitem],button','glass-navigation-menu-basic':B,'glass-popover-basic':B,'glass-date-picker-basic':B,'glass-date-range-picker-basic':B,'glass-time-picker-basic':B,'glass-color-picker-basic':B,'glass-emoji-picker-basic':B,'glass-popconfirm-basic':B,'glass-hover-card-basic':'H','glass-tooltip-basic':'H','glass-dialog-basic':B,'glass-sheet-basic':B,'glass-command-dialog':B,'glass-tour-basic':B,'glass-toast-basic':B,'glass-split-button-basic':M,'glass-filters-basic':B,'glass-prompt-input-basic':M,'glass-data-table-basic':M,'glass-item-basic':M,'glass-search-basic':'T','glass-lightbox-basic':B,'glass-accordion-basic':B,'glass-collapsible-basic':B,'glass-floating-action-button-basic':B,'glass-tree-view-basic':'[role=treeitem]','glass-native-select-basic':'F','glass-input-basic':'F','glass-textarea-basic':'F','glass-date-reel-basic':'P','glass-tabs-basic':'N1:[role=radio],label','glass-tab-bar-basic':'N1:button,a','glass-toggle-basic':B,'glass-toggle-group-basic':'N1:'+B,'checkbox':'[role=checkbox],input','switch':'[role=switch],input','radio-group':'N1:[role=radio],label','glass-choice-card-basic':'N1:[role=radio],[role=checkbox],label','glass-chip-basic':B,'glass-copy-button-basic':B,'glass-action-button-basic':B,'glass-event-calendar-basic':'button[aria-haspopup]','glass-sidebar-basic':B,'glass-navbar-basic':B,'glass-trace-basic':B,'glass-questionnaire-basic':'N1:[role=radio],label,button','glass-stepper-basic':'N1:'+B,'glass-pagination-basic':'N2:button,a','glass-audio-player-basic':'NO','glass-chart-basic':'H2'}
module.exports=async({open,ok})=>{const jobs=[];for(const id of ids)for(const theme of ['dark','light'])for(const ph of [0,1]){const n=`${id}--${theme}-${ph?'phone':'desk'}`;if(!fs.existsSync(path.join(dir,n+'.done')))jobs.push([n,id,theme,ph])}
 console.log(S,'left',jobs.length);let did=0
 const settle=async(p,max=9000)=>{let last='',buf,s=Date.now(),same=0;for(;;){buf=await p.screenshot();const h=crypto.createHash('md5').update(buf).digest('hex');if(h===last){if(++same>=2)break}else same=0;last=h;if(Date.now()-s>max)break;await p.waitForTimeout(350)}return buf}
 await Promise.all([0,1,2].map(async()=>{for(let j;Date.now()-t0<78000&&(j=jobs.shift());){const [n,id,theme,ph]=j;let p;const w=f=>path.join(dir,n+f);try{
  p=await open(id,{theme,phone:!!ph,width:900,height:700,deviceScaleFactor:1});await p.mouse.move(1,1);fs.writeFileSync(w('-0rest.png'),await settle(p,5000))
  const a=A[id];if(a&&a!=='NO'){const st=p.locator('[data-stage]').first();let nth=0,s=a;const m=/^N(\d):/.exec(a);if(m){nth=+m[1];s=a.slice(3)}
   const at=async(l)=>{await l.scrollIntoViewIfNeeded();const b=await l.boundingBox();return [b.x+b.width/2,b.y+b.height/2]}
   const press=async l=>{const [x,y]=await at(l);if(ph)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y)}
   if(a==='H'||a==='H2'){const l=a==='H'?st.locator('a,button').first():st.locator('svg').first();const [x,y]=await at(l);ph?await p.touchscreen.tap(x,y):await p.mouse.move(x,y,{steps:4})}
   else if(a==='R'){const b=await st.locator('>*').last().boundingBox();await p.mouse.click(b.x+b.width/3,b.y+b.height/3,{button:'right'})}
   else if(a==='T'){await press(st.locator('input').first());await p.keyboard.type('g')}
   else if(a==='F')await st.locator('input,textarea,select').first().focus()
   else if(a==='P')await press(st.locator('>*').first())
   else await press(st.locator(s).filter({visible:true}).nth(nth))
   await p.waitForTimeout(2200);fs.writeFileSync(w('-1open.png'),await settle(p,9000))}
  fs.writeFileSync(w('.done'),'');did++}catch(e){console.log('ERR',n,e.message.slice(0,140).replace(/\n/g,' '));fs.writeFileSync(w('.done'),'err')}finally{await p?.context().close().catch(()=>{})}}}))
 console.log('did',did,'left',jobs.length)}
