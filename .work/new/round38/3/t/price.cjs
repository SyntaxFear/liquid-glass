const { same, put, page, html, calm } = require('./same.cjs')
module.exports = async ({ open, ok, settle }) => {
  const S = same(ok); const p = await open('s/Pricing', { nogl: false, height: 900 })
  await S(p, 'price rest', { keep: true })
  await put(p, { period: 'year' }); await settle(p, 120); await put(p, { period: 'month' }); await settle(p, 100); await put(p, { period: 'year' }); await S(p, 'price year')
  await put(p, { currency: 'EUR', currentPlan: 'team', variant: 'glass' }); await html(p, { lang: 'de' }); await S(p, 'price glass euro, current', { keep: true })
  await put(p, `{plans: window.P.plans.slice(1), compare: [{label:'Projects', values:{team:10, firm:true}}, {label:'More'}]}`); await html(p, { theme: 'dark', dir: 'rtl', lang: 'ar-EG' }); await S(p, 'price two plans, table, arabic dark', { keep: true })
  await page(p, { width: 330 }); await S(p, 'price narrow')
  await page(p, { hide: true }); await put(p, { period: 'month', periods: [{ value: 'month', label: 'Monat' }, { value: 'year', label: 'Jahr' }, { value: 'ever', label: 'Immer' }] }); await settle(p, 200); await page(p, { hide: false, width: 860 }); await html(p, { theme: 'light', dir: 'ltr', lang: 'en' }); await S(p, 'price hidden, three periods')
  await p.done()
}
