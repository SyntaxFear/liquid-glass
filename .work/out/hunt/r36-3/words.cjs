// The letters of a unit in a rolling number: joined and the right way round (Arabic, Persian), with their vowels (Thai, Hindi).
module.exports = async ({ open, settle, ok }) => { for (const lang of ['ar', 'ar-EG', 'fa', 'he', 'hi', 'th', 'ja', 'de', 'en']) { const p = await open('words/Scene', { nogl: true, lang, dir: /^(ar|fa|he)/.test(lang) ? 'rtl' : 'ltr', height: 420 })
 await p.getByRole('button', { name: '+' }).click(); await settle(p, 1800)
 const r = await p.evaluate(() => [...document.querySelectorAll('.t-reel')].map((reel) => { const all = [...reel.children]; let torn = 0; all.forEach((c, i) => { const n = all[i + 1]; if (n && c.className === 't-reel-sep' && n.className === 't-reel-sep' && /[\p{L}\p{M}]/u.test(c.textContent) && /[\p{L}\p{M}]/u.test(n.textContent)) torn++ }); return { say: reel.nextSibling.textContent, torn } }))
 ok(`${lang}: no word torn in ${r.length} numbers`, r.length >= 4 && r.every((x) => !x.torn || !/[\u0590-\u0eff]/.test(x.say)), JSON.stringify(r.filter((x) => x.torn).map((x) => x.say)))
 if (process.env.SHOT) await p.screenshot({ path: `${__dirname}/words-${process.env.SHOT}-${lang}.png` }); await p.done() } }
