module.exports=async({open})=>{const n=process.env.APP,th=process.env.THEME;const p=await open(n+'/App',{width:1100,height:800,theme:th,wait:3000,quiet:true});const t=(x)=>p.getByText(x,{exact:true}).first()
if(n==='fire'){await p.getByText('Open Smoke in a cellar').click();await p.waitForTimeout(3000)}
if(n==='wed'){await p.getByRole('switch').click();await p.getByRole('button',{name:/Answers by/}).click();await p.waitForTimeout(3000)}
if(n==='lab'){await t('Plate').click();await p.waitForTimeout(500);await t('Linear 90°').click();await p.waitForTimeout(4000)}
await p.screenshot({path:`${__dirname}/pic/gl-${n}.png`});await p.done()}
