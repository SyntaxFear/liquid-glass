module.exports=async({open,ok})=>{const A=process.env.APP;const p=await open(A+'/App',{width:1100,height:820,wait:3500});const B=(n)=>p.getByRole('button',{name:n,exact:true});
if(A==='wind'){await p.getByRole('menuitem',{name:'View'}).click();await p.getByRole('menuitemcheckbox',{name:'Dark'}).click();await p.waitForTimeout(600);await p.keyboard.press('Escape');await B('W02').click()}
if(A==='pot'){await B('Glaze').click();await p.getByRole('combobox',{name:'Message'}).or(p.getByRole('textbox',{name:'Message'})).first().click();await p.keyboard.type('Ask @')}
if(A==='drive'){await B('Night').click();await B('Begin').click();await p.waitForTimeout(1000);await B('Send me a code').click()}
await p.waitForTimeout(3500);await p.screenshot({path:`${__dirname}/pic/gl-${A}.png`});await p.done()}
