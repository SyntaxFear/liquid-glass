const {run}=require('./h.cjs')
run(async({each})=>{ // twice: what stands
 for(let i=0;i<2;i++){await each('misc-rangecal2',[{},{phone:true}],async h=>{const D=x=>h.p.getByRole('gridcell',{name:new RegExp(x+', 20\\d\\d')}).first();const L=[];for(const d of ['May 3','May 20','May 22','May 3','May 24'])await h.press(D(d),350);console.log('3,20,22,3,24 ->',await h.p.evaluate(()=>window.log));await h.press(D('May 6'),300);console.log('then 6 ->',await h.p.evaluate(()=>window.log))})}
})
