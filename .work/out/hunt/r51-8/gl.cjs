// One picture in real glass of each app, light and dark.
module.exports=async({open,ok})=>{const A=process.env.A
const go={book:async(p)=>{await p.locator('button').filter({hasText:/^Next/}).last().click();await p.keyboard.type('i')},
team:async(p)=>{await p.waitForTimeout(800);await p.getByRole('button',{name:/Move Task 1$/}).focus();await p.getByText('Task 5',{exact:true}).click({button:'right'})},
chat:async(p)=>{await p.getByRole('textbox',{name:'Message'}).fill('See you')},
shop:async(p)=>{await p.getByRole('button',{name:/^Trip 2/}).first().click();await p.waitForTimeout(1500);await p.getByRole('button',{name:'Review'}).first().click()}}
for(const theme of ['light','dark']){const p=await open(A+'/App',{theme,width:1100,height:820,wait:2500,timeout:60000});await go[A](p);await p.waitForTimeout(3500);await p.screenshot({path:`${__dirname}/pic/gl-${A}-${theme}.png`,timeout:60000});await p.done()}}
