module.exports = async ({ open }) => {
  const p = await open('Num', { theme: 'dark', nogl: true, lang: 'de' })
  console.log(await p.evaluate(() => document.documentElement.lang + ' ' + navigator.language + ' ' + [...document.querySelectorAll('input[aria-label]')].map((e) => e.value).join('  ')))
  await p.waitForTimeout(1500); console.log(await p.evaluate(() => [...document.querySelectorAll('input[aria-label]')].map((e) => e.value).join('  ')))
}
