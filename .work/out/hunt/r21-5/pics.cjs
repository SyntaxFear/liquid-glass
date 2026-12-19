const L=require('/home/claude/liquid-glass/.work/tools/lib.cjs'),fs=require('fs')
const ids='date-range-picker-basic date-range-picker-presets time-picker-basic time-picker-columns time-picker-form date-reel-basic event-calendar-basic event-calendar-month event-calendar-details dropdown-menu-basic dropdown-menu-stretch dropdown-menu-group menu-basic menu-sides menu-options context-menu-basic context-menu-rows menubar-basic menubar-fold popover-basic tooltip-basic tooltip-sides hover-card-basic hover-card-list hover-card-loading popconfirm-basic popconfirm-rows dialog-basic dialog-stack dialog-alert dialog-inline'.split(' ')
const mode=process.env.MODE, o=mode==='light'?{width:760,height:460}:{theme:'dark',phone:true}
module.exports=async({open})=>{const t=Date.now(); for(const id of ids){const f=`${__dirname}/p-${mode}-${id}.png`; if(fs.existsSync(f))continue; if(Date.now()-t>420000){console.log('more at',id);return}
 try{const p=await open('glass-'+id,o); await p.waitForTimeout(900); await act(p,id); await p.waitForTimeout(900); await p.screenshot({path:f}); await p.close()}catch(e){console.log(id,e.message.slice(0,150))}} console.log('done')}
async function act(p, id) { p.setDefaultTimeout(12000); const b = (n) => p.getByRole('button', { name: n }).first()
  if (/^date-range|^time/.test(id)) return b(/Choose/).click()
  if (/^event-calendar-basic|details/.test(id)) return p.locator('[data-event-value]').first().click()
  if (/^dropdown|^menu-|^menubar/.test(id)) return p.locator('[aria-haspopup=menu]').first().click()
  if (/^context/.test(id)) { const e = id.includes('basic') ? p.getByRole('group').first() : p.getByText('Up to Kazbegi'); return e.click({ button: 'right' }) }
  if (/^popover|^popconfirm|^dialog/.test(id)) return p.getByRole('button').first().click()
  if (/^tooltip/.test(id)) return p.keyboard.press('Tab')
  if (/^hover/.test(id)) { await p.getByRole('link').first().focus(); await p.keyboard.press('Shift'); return p.waitForTimeout(600) } }
