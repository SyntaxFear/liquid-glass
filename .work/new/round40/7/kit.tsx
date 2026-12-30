const I = <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7" /></svg>
export const ICONS = 'sun,moon,cloud,rain,house,star,heart,flag,bell,book,cart,car,bus,tree,leaf,fish,bird,cat,dog,key,lock,mail,map,pen'.split(',').map((name, i) => ({ name, icon: I, group: i < 12 ? 'One' : 'Two' }))
