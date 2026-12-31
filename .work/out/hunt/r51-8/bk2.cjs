module.exports=async({open})=>{const p=await open('book/App',{nogl:true,width:1280,height:900});await p.getByRole('button',{name:'Sign in'}).click();await p.waitForTimeout(900)
const s=async(w)=>console.log(w,await p.evaluate(()=>{const e=document.activeElement;return e.outerHTML.slice(0,160).replace(/class="[^"]*"/,'')+' | '+[...document.querySelectorAll('form input')].map(i=>i.name+':'+i.type+':'+i.checked+':'+i.value+':'+i.validity.valid).join(' ')}))
await s('open');for(const k of ['=ana@x.ge','Tab','Tab','=longenough','Tab','Tab','Space','Tab','Enter']){k[0]==='='?await p.keyboard.type(k.slice(1)):await p.keyboard.press(k);await p.waitForTimeout(300);await s(k)}
await p.waitForTimeout(900);await s('later');await p.screenshot({path:'/tmp/bk2.png'});await p.done()}
