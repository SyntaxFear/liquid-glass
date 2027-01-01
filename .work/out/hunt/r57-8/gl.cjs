const fs=require('fs');const which=process.env.S
module.exports=async({open,ok})=>{const p=await open(which+'/App',{theme:which==='kin'?'dark':'light',width:1100,height:820,wait:3500});
if(which==='tailor'){await p.getByRole('button',{name:'Next'}).last().click();await p.waitForTimeout(600);await p.getByRole('button',{name:'Next'}).last().click();await p.waitForTimeout(600);await p.getByRole('gridcell',{name:/January 14/}).click()}
if(which==='kin'){await p.getByRole('button',{name:'Add a child'}).click()}
if(which==='quiz'){await p.getByRole('textbox').first().click();await p.keyboard.type('1234');await p.waitForTimeout(1500);await p.getByRole('radio',{name:'Play'}).click();await p.waitForTimeout(800);await p.getByRole('button',{name:'Add',exact:true}).click()}
await p.waitForTimeout(3500);await p.screenshot({path:`${__dirname}/pic/gl-${which}.png`});await p.done()}
