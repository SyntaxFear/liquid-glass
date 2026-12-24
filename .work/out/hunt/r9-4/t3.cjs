const {run}=require('./h.cjs')
run(async({each})=>{
 for(const w of [50,400,1000])await each('glass-otp-input-kinds',{},async(h,q)=>{const a=h.p.locator('input').nth(0),b=h.p.locator('input').nth(1);await h.press(h.b('Open'),700);await a.focus();await h.keys('End');await h.p.keyboard.type('7r2',{delay:40});await h.press(h.b('Open'),700);await b.focus();await h.p.keyboard.type('1234',{delay:40});await h.wait(w);const y=(await h.b('Open').boundingBox()).y;await h.press(h.b('Open'),1600);console.log(w,y,(await h.b('Open').boundingBox()).y,(await h.txt()).slice(-80))})
})
