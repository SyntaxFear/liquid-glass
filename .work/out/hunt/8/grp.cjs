const T=`glass-button-group-basic|[data-stage] [role=toolbar] button
glass-button-group-vertical|[data-stage] [role=toolbar] button
glass-toggle-group-basic|[data-slot=toggle]
glass-toggle-group-vertical|[data-slot=toggle]
glass-toolbar-vertical|[data-stage] [role=toolbar] button
glass-rich-text-editor-basic|[role=toolbar] button
glass-tabs-basic|[data-slot=segmented-control-item]
glass-tabs-vertical|[data-slot=segmented-control-item]
glass-tab-bar-basic|[role=tab]
glass-code-block-tabs|[role=tab],[role=radio]
glass-chip-basic|[data-stage] button
glass-chip-removable|[data-stage] button
glass-avatar-group-basic|[data-slot=avatar]
glass-radio|
radio-group|[role=radio]
glass-choice-card-basic|[role=radio]
glass-choice-card-multiple|[role=checkbox]
glass-rating-basic|[role=radio]
glass-listbox-basic|[role=option]
glass-tree-view-basic|[role=treeitem]
glass-menubar-basic|[role=menuitem]
glass-navigation-menu-basic|[data-slot=navigation-menu-trigger]
glass-accordion-basic|[data-slot=accordion-trigger]
glass-pagination-basic|[data-slot=pagination-link]
glass-stepper-basic|[data-stage] ol button
glass-carousel-vertical|[data-slot=carousel-indicator]
glass-carousel-basic|[data-slot=carousel-indicator]
glass-file-upload-basic|[data-slot=file-input-item]
glass-attachment-basic|[data-stage] li button
glass-calendar-basic|[role=gridcell]
glass-filters-basic|[data-stage] [aria-haspopup]
glass-emoji-picker-reactions|[data-stage] button
glass-sortable-list-basic|[data-sortable-handle],[aria-label^=Move]
glass-kanban-basic|[aria-label^=Move]
glass-timeline-basic|[data-slot=timeline-item]
glass-message-basic|[role=article]
glass-message-scroller-basic|[role=article]
glass-table-of-contents-basic|nav a
glass-sidebar-basic|nav a
glass-item-basic|li button
glass-otp-input-basic|input
glass-action-bar-photos|[role=toolbar] button
glass-questionnaire-basic|[role=radio]
glass-event-calendar-basic|[data-event-stop]
glass-chart-basic|[role=slider]
range-slider|input
glass-knob-basic|input
glass-compare-slider-basic|input
glass-audio-player-basic|input
glass-video-player-basic|input
glass-image-cropper-basic|[role=slider]
glass-resizable-panels-basic|[role=separator]
glass-number-input-basic|input
glass-date-reel-basic|input`.split('\n').map(x=>x.split('|')).filter(x=>x[1])
module.exports=async({open})=>{const [a,b]=(process.env.R||'0,99').split(',').map(Number);const t0=Date.now()
 for(const [id,sel] of T.slice(a,b)){ if(Date.now()-t0>74000){console.log('STOP',id,T.findIndex(x=>x[0]===id));break}
 try{const p=await open(id,{nogl:true})
  const now=()=>p.evaluate((sel)=>{const e=document.activeElement;const l=[...document.querySelectorAll(sel)].filter(x=>x.getClientRects().length);const v=e.getAttribute('aria-valuenow')??(e.type==='range'?e.value:null)??(e.tagName==='INPUT'?e.value:null);return (l.length>1?l.indexOf(e):'')+(v!==null&&v!==''?'='+(e.getAttribute('aria-valuetext')||v):'')+(e.getAttribute('aria-checked')==='true'||e.getAttribute('aria-selected')==='true'||e.getAttribute('aria-pressed')==='true'?'*':'')},sel)
  const n=await p.evaluate((sel)=>{const l=[...document.querySelectorAll(sel)].filter(x=>x.getClientRects().length);const f=l.find(x=>x.tabIndex===0)||l[0];f?.focus({focusVisible:true});return l.length+' tab0='+l.filter(x=>x.tabIndex===0).length+' ori='+(l[0]?.closest('[aria-orientation]')?.getAttribute('aria-orientation'))},sel)
  const s=['at '+await now()]; const k=async(key,t=130)=>{await p.keyboard.press(key);await p.waitForTimeout(t);return now()}
  s.push('Right '+await k('ArrowRight'),'Left '+await k('ArrowLeft'),'Left '+await k('ArrowLeft'),'Down '+await k('ArrowDown'),'Up '+await k('ArrowUp'),'End '+await k('End'),'Right '+await k('ArrowRight'),'Down '+await k('ArrowDown'),'Home '+await k('Home'),'Up '+await k('ArrowUp'),'PgDn '+await k('PageDown'),'Left '+await k('ArrowLeft'))
  console.log(id.replace('glass-',''),'n='+n,'|',s.join(', ')); await p.context().close()}catch(e){console.log(id,'ERR',e.message.slice(0,100))}}}
