// all open panes, one page each
const L=require('/home/user/liquid-glass/.work/tools/lib.cjs')
const A={
 'glass-select-basic':['[role=combobox],button',1],'glass-combobox-basic':['input'],'glass-multi-select-basic':['input'],'glass-phone-input-basic':['button'],
 'glass-dropdown-menu-basic':['button'],'glass-menu-basic':['button'],'glass-context-menu-basic':['R'],'glass-menubar-basic':['button,[role=menuitem]'],
 'glass-navigation-menu-basic':['button'],'glass-popover-basic':['button'],'glass-date-picker-basic':['button'],'glass-time-picker-basic':['button'],
 'glass-color-picker-basic':['button'],'glass-emoji-picker-basic':['button'],'glass-popconfirm-basic':['button'],'glass-hover-card-basic':['H'],
 'glass-tooltip-basic':['H'],'glass-dialog-basic':['button'],'glass-sheet-basic':['button'],'glass-command-dialog':['button'],
 'glass-tour-basic':['button'],'glass-toast-basic':['button'],'glass-split-button-basic':['button:nth-of-type(2)'],'glass-floating-window-basic':['N'],
 'glass-filters-basic':['button'],'glass-input-group-menu':['button'],'glass-table-of-contents-pill':['button'],'glass-prompt-input-basic':['[aria-haspopup=menu]'],
 'glass-data-table-basic':['[aria-haspopup=menu]'],'glass-item-basic':['[aria-haspopup=menu]'],'glass-search-basic':['T'],'glass-questionnaire-basic':['N']}
module.exports=async({open,ok,browser})=>{const theme=process.env.THEME||'dark',[a,z]=process.env.PART.split('-').map(Number),ks=Object.keys(A).slice(a,z),pics=[]
 for(let i=0;i<ks.length;i+=2)await Promise.all(ks.slice(i,i+2).map(async(d,k)=>{const p=await open(d,{theme,width:620,height:620,nogl:!process.env.GL}),[s]=A[d];try{
  const st=p.locator('[data-stage]').first(); const el=/^[RHNT]$/.test(s)?null:st.locator(s).first()
  if(el){const b=await el.boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height/2)}
  else if(s==='H')await st.locator('a,button').first().hover()
  else if(s==='R'){const b=await st.locator('>*').last().boundingBox();await p.mouse.click(b.x+b.width/3,b.y+b.height/3,{button:'right'})}
  else if(s==='T'){await st.locator('input').click();await p.keyboard.type('g')}
  await p.waitForTimeout(+process.env.W||(process.env.GL?9000:1500))
  const rows=p.locator('[data-glass-popup] [role=option]:visible,[data-glass-popup] [role=menuitem]:visible,[role=menuitemradio]:visible,[role=listbox] [role=option]:visible'); if(process.env.HOVER!=='0'&&await rows.count()>1){await rows.nth(1).hover({timeout:4000}).catch(()=>{});await p.waitForTimeout(500)}
  }catch(e){console.log(d,e.message.slice(0,120))}
  const f=`${__dirname}/.o${i+k}.png`;await p.screenshot({path:f});pics[i+k]=[d,f];await p.context().close()}))
 await L.montage(browser,`${__dirname}/${process.env.OUT||'m'}-open${process.env.PART}-${theme}.png`,4,470,pics)}
