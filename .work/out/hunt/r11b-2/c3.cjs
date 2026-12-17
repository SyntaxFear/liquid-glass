const { mk } = require('./u.cjs')
module.exports = async ({ open }) => { let h = await open('club', {theme:'dark',pg:'settings'}), { click, b, key, step, p } = mk(h); const z=()=>p.getByRole('combobox',{name:'Time zone'})
 for(const t of ['İ','i','İst','ist','l','L']){ await step('open '+t,()=>click(z())); await step('  type '+t,()=>p.keyboard.type(t,{delay:60})); await step('  enter',()=>key('Enter')); console.log('   =>',await z().innerText())}
 await z().focus(); for(const t of ['İ','ist','t']){await h.wait(1200);await step('closed '+t,()=>p.keyboard.type(t,{delay:60}));console.log('   =>',await z().innerText(),await h.menus()); await key('Escape')}
 await step('people',()=>click(p.getByRole('link',{name:'You'}).first())); await step('tab',()=>click(p.getByText('People',{exact:true}))); await h.shot('c3-people'); await step('follow',()=>click(b('Follow').or(p.getByRole('button',{name:'Follow'}).first()).first())); await step('person',()=>click(p.getByText('Mateo Silva')));
 await h.close() }
