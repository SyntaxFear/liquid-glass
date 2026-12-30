const h=require('./h.cjs');h.run(['a','b'],async({open,ok})=>{const w=process.env.W
 if(w=='1'){const p=await open('a/Rec',{in:'Dialog',theme:'dark',width:500,height:720,timeout:60000});await h.cmp(p,ok,'rec dialog',{keep:true});for(const s of ['many','empty','order','many']){await h.put(p,{s});await p.waitForTimeout(130)}await h.cmp(p,ok,'rec dialog rush',{keep:true});await p.done()}
 if(w=='2'){ // held while the value is set from outside
  const p=await open('b/PadIn',{width:620,height:420,timeout:60000});await h.rest(p,4000)
  const b=await p.locator('[role=group] [dir=ltr]').first().boundingBox();await p.mouse.move(b.x+100,b.y+60);await p.mouse.down();await p.mouse.move(b.x+140,b.y+80,{steps:4});await p.waitForTimeout(400)
  await h.put(p,{s:'moved'});await p.waitForTimeout(600);await p.mouse.move(b.x+150,b.y+90);await p.waitForTimeout(300);await p.mouse.up();await h.cmp(p,ok,'pad value while held',{keep:true})
  for(const s of ['a','card','moved','card']){await h.put(p,{s});await p.waitForTimeout(130)}await h.theme(p,'dark');await h.cmp(p,ok,'pad card rush dark',{keep:true});await p.done()}
})
