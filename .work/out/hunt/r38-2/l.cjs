const h=require('./h.cjs');const fs=require('fs');h.run(['k'],async({open,ok})=>{const p=await open('k/Head',{width:560,height:360,timeout:60000,theme:process.env.T||'light'});await h.rest(p,3000)
 const set=(o)=>p.evaluate(o=>window.head(o),o);const names=[]
 // fresh = the same page after the bar is told to look again (a hair of scroll and back)
 const c=async(n)=>{const a=await h.snap(p,'H'+names.length+'A');await p.mouse.wheel(0,3);await p.waitForTimeout(300);await p.mouse.wheel(0,-3);await p.setViewportSize({width:561,height:360});await p.setViewportSize({width:560,height:360});await p.waitForTimeout(600);const b=await h.snap(p,'H'+names.length+'B');names.push(n);const d=h.diff(a.f,b.f);ok(n,+d.split(' ')[0]<=150,d+' '+a.still+b.still)}
 await p.mouse.wheel(0,300);await p.waitForTimeout(700);await c('bar at rest');await set({c:2});await p.waitForTimeout(1500);await c('rows below changed colour')
 await set({title:'A much longer name of a page that is cut'});await c('title');await set({d:false});await c('no description');await set({chips:true});await c('chips');await set({acts:false,back:false});await c('no parts');await set({acts:true,back:true,surface:'clear'});await c('clear')
 await set({n:1});await p.waitForTimeout(600);await c('emptied');await set({n:14,surface:undefined});await p.waitForTimeout(600);await c('filled');await p.done()})
