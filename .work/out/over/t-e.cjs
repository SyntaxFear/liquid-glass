module.exports=async({open,ok})=>{
 const p=await open('glass-zz-over');await p.getByText('Open',{exact:true}).click();await p.waitForTimeout(1500);await p.getByRole('button',{name:'Leave'}).click();await p.waitForTimeout(2500);await p.screenshot({path:__dirname+'/s-indialog.png'})
 await p.getByRole('button',{name:'Stay'}).click();let i=0;while(await p.getByText('Leave this trip?').count()&&i<60){await p.waitForTimeout(250);i++}
 ok('the question goes',await p.getByText('Leave this trip?').count()===0,`${i*250} ms`);ok('the dialog stays',await p.getByRole('dialog',{name:'Trip'}).count()===1)
 await p.keyboard.press('Escape');await p.waitForTimeout(2000);ok('Escape then closes the dialog',await p.getByRole('dialog').count()===0)
}
