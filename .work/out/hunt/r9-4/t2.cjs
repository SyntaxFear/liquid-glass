const {run}=require('./h.cjs')
run(async({each})=>{
 await each('glass-otp-input-kinds',{},async(h,q)=>{const a=h.p.locator('input').nth(0),b=h.p.locator('input').nth(1);await a.focus();await h.keys('End');await h.p.keyboard.type('7r2',{delay:40});await b.focus();await h.p.keyboard.type('1234',{delay:40});await h.press(h.b('Open'),300);console.log(await h.txt());await h.wait(900);console.log(await h.txt());await h.shot('otp');console.log(await h.p.evaluate(()=>[...document.querySelectorAll('input')].map(i=>[i.name,i.value,i.validationMessage,i.type])))
  await h.press(h.b('Open'),1800);console.log(await h.txt())})
 await each('glass-editable-text-rename',[{},{phone:true}],async h=>{await h.look();await h.press(h.p.getByRole('button').nth(-1),500);await h.keys('Control+End','Enter');await h.p.keyboard.type('Third');await h.look();await h.keys('Control+Enter');await h.wait(500);await h.look()})
 await each('glass-phone-input-form',{},async h=>{await h.press(h.b('Save'),700);console.log(await h.txt());const f=h.p.locator('input[type=tel]').first();await f.focus();await h.keys('End');await h.p.keyboard.type('6');console.log(await f.inputValue());await h.press(h.b('Save'),1700);console.log(await h.txt())})
})
