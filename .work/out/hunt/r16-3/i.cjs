module.exports = async ({open,ok}) => { const {S,T}=require('./run.cjs')(open,ok)
 await S(process.env.ONLY||'Ctrl',async(p,say)=>{const f=p.getByRole('combobox',{name:'Ms'}).first();
 await f.scrollIntoViewIfNeeded();await f.click();await p.keyboard.type('guides',{delay:60});await T(p,300);await p.keyboard.press('Tab');await T(p,500);await say('tab',await f.inputValue());
 await f.click();await p.keyboard.type('support',{delay:60});await T(p,300);await p.locator('#aft').click({force:true});await T(p,300);await say('press outside',await f.inputValue())})
}
