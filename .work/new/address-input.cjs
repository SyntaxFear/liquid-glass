// Address Input: each country's own fields, a suggestion that fills in the rest, and one address that is said and sent.
module.exports = async ({ open, ok, settle }) => {
  const part = (p, n) => p.locator(`[data-address=${n}] input:not([type=hidden])`).first()
  const val = (p, n) => part(p, n).inputValue()
  const all = async (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-address]')].map((f) => [f.dataset.address, f.querySelector('input').value])))
  const order = (p) => p.evaluate(() => [...document.querySelectorAll('[data-address]')].map((f) => f.dataset.address).join())
  const names = (p) => p.evaluate(() => [...document.querySelectorAll('[data-address] label')].map((f) => f.textContent).join())
  const said = (p, n = 'said') => p.evaluate((n) => window[n] ?? [], n)
  const last = async (p) => (await said(p)).at(-1)
  const rows = (p) => p.evaluate(() => [...document.querySelectorAll('[data-glass-popup][data-open] [role=option]')].map((r) => r.textContent))
  const shut = async (p) => !(await p.evaluate(() => !!document.querySelector('[data-glass-popup][data-open]')))
  const type = async (p, n, text) => { await part(p, n).click(); await part(p, n).fill(''); await p.keyboard.type(text) }
  const browser = (p, n, text) => p.evaluate(([n, t]) => { const i = document.querySelector(`[data-address=${n}] input`); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, t); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })) }, [n, text])

  const parts = [
    async (p) => {
      p = await open('address-input/Shape', { nogl: true })
      const shapes = [
        ['US', 'country,line1,line2,city,region,postalCode', 'Country,Street address,Apartment, floor,City,State,ZIP code'],
        ['GB', 'country,line1,line2,city,postalCode', 'Country,Street address,Apartment, floor,Town or city,Postcode'],
        ['DE', 'country,line1,line2,postalCode,city', 'Country,Street address,Apartment, floor,Postal code,City'],
        ['HU', 'country,city,line1,line2,postalCode', 'Country,City,Street address,Apartment, floor,Postal code'],
        ['IT', 'country,line1,line2,postalCode,city,region', 'Country,Street address,Apartment, floor,Postal code,City,Province'],
        ['JP', 'country,postalCode,region,city,line1,line2', 'Country,Postal code,Prefecture,City,Street address,Apartment, floor'],
        ['AE', 'country,line1,line2,city,region', 'Country,Street address,Apartment, floor,City,Emirate'],
        ['HK', 'country,line1,line2,city', 'Country,Street address,Apartment, floor,District'],
        ['SG', 'country,line1,line2,postalCode', 'Country,Street address,Apartment, floor,Postal code'],
        ['GE', 'country,line1,line2,city,postalCode', 'Country,Street address,Apartment, floor,City,Postal code'],
        ['ie', 'country,line1,line2,city,region,postalCode', 'Country,Street address,Apartment, floor,Town or city,County,Eircode'],
        ['QQ', 'country,line1,line2,city,postalCode', null],
        [null, 'country,line1,line2,city,postalCode', 'Country,Street address,Apartment, floor,City,Postal code'],
      ]
      for (const [country, o, n] of shapes) { await p.evaluate((country) => window.set({ country }), country); await settle(p, 60); ok(`${country}: its parts, in its order, under its names`, (await order(p)) === o && (!n || (await names(p)) === n), `${await order(p)} ${await names(p)}`) }
      ok('nothing is said of a value of yours', (await said(p)).length === 0)
      // Another country, by hand.
      await p.evaluate(() => window.set({ country: 'US', line1: '1 A St', line2: '2', city: 'Reno', region: 'NV', postalCode: '89501' })); await settle(p, 60)
      await part(p, 'country').fill(''); await settle(p, 60); await type(p, 'country', 'united states'); await p.keyboard.press('Enter'); await settle(p, 400); ok('emptied, and the same one again: its state stays', (await last(p)).country === 'US' && (await last(p)).region === 'NV', JSON.stringify(await last(p)))
      await type(p, 'country', 'canada'); await p.keyboard.press('Enter'); await settle(p, 400)
      ok('another country: its state goes, the rest stays', JSON.stringify(await last(p)) === '{"country":"CA","line1":"1 A St","line2":"2","city":"Reno","region":"","postalCode":"89501"}', JSON.stringify(await last(p)))
      await type(p, 'country', 'hong'); await p.keyboard.press('Enter'); await settle(p, 400); ok('one without postal codes: it goes too', (await last(p)).postalCode === '' && (await last(p)).city === 'Reno')
      ok('the focus stays in the country', await part(p, 'country').evaluate((e) => e === document.activeElement))
      await p.evaluate(() => window.set({ country: null, city: 'Lyon', region: 'x', postalCode: '69001' })); await settle(p, 60); await type(p, 'country', 'france'); await p.keyboard.press('Enter'); await settle(p, 400)
      ok('the first country leaves what is written', (await last(p)).city === 'Lyon' && (await last(p)).postalCode === '69001')
      await p.evaluate(() => window.set({ country: 'FR', city: null, line1: undefined })); await settle(p, 60); ok('null and undefined are empty', (await val(p, 'city')) === '' && (await val(p, 'line1')) === '')
      // Two beside each other, and one under the other.
      const at = (n) => p.locator(`[data-address=${n}]`).boundingBox()
      await p.evaluate(() => { window.set({ country: 'US' }); window.give({ style: { width: 900 } }) }); await settle(p, 100)
      let [c, r, z] = [await at('city'), await at('region'), await at('postalCode')]; ok('wide: the state and the ZIP code share a row, never three', r.y === z.y && c.y < r.y && Math.abs(r.width - z.width) < 1 && c.width === 900, JSON.stringify([c, r, z]))
      await p.evaluate(() => window.give({ style: { width: 479 } })); await settle(p, 100); [r, z] = [await at('region'), await at('postalCode')]; ok('under 480: one under the other', z.y > r.y && r.width === 479, JSON.stringify([r, z]))
      for (const [size, h] of [['sm', 32], ['md', 40], ['lg', 48]]) { await p.evaluate((size) => window.give({ size, loadOptions: async () => [] }), size); await settle(p, 100); const hs = await p.evaluate(() => [...document.querySelectorAll('[data-address] [data-glass-host]')].map((e) => e.offsetHeight)); ok(`${size}: every field ${h}`, hs.length === 6 && hs.every((x) => x === h), hs.join()) }
      await p.done()
    },
    async (p) => {
      p = await open('address-input/Many', { nogl: true })
      await type(p, 'line1', 'ma'); await settle(p, 400); ok('two letters: nobody is asked', (await said(p, 'asked')).length === 0 && (await shut(p)))
      await p.keyboard.press('ArrowDown'); await settle(p, 200); ok('nor by the arrow key', (await said(p, 'asked')).length === 0 && (await shut(p)))
      await p.keyboard.type('rket'); await settle(p, 700); let r = await rows(p)
      ok('asked once typing rests, in the country', JSON.stringify(await said(p, 'asked')) === '[["market","US"]]', JSON.stringify(await said(p, 'asked'))); ok('three found, each with its city', r.length === 3 && /Boston/.test(r[1]) && /Denver/.test(r[2]), r.join('|'))
      ok('its letters stand out', (await p.evaluate(() => document.querySelector('[role=option]').innerHTML.includes('</span>Market<span'))))
      const n = (await said(p)).length
      await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 500)
      ok('two of one name: the one that was meant', JSON.stringify(await all(p)) === '{"country":"United States","line1":"12 Market Street","line2":"Floor 2","city":"Denver","region":"Colorado","postalCode":"80202"}', JSON.stringify(await all(p)))
      ok('said once, whole', (await said(p)).length === n + 1 && JSON.stringify(await last(p)) === '{"country":"US","line1":"12 Market Street","line2":"Floor 2","city":"Denver","region":"CO","postalCode":"80202"}', JSON.stringify(await last(p)))
      ok('no list opened by it, the caret stays in the street, nobody asked again', (await shut(p)) && (await part(p, 'line1').evaluate((e) => e === document.activeElement)) && (await said(p, 'asked')).length === 1)
      await type(p, 'line1', '548'); await settle(p, 700); await p.getByRole('option').first().click(); await settle(p, 400)
      ok('a region by its name is the one in the list, and the apartment stays', (await last(p)).region === 'CA' && (await val(p, 'region')) === 'California' && (await val(p, 'line2')) === 'Floor 2', JSON.stringify(await last(p)))
      await type(p, 'city', 'Oakland'); ok('each can be changed', (await last(p)).city === 'Oakland' && (await last(p)).line1 === '548 Market Street')
      await type(p, 'line1', 'nowhere'); await settle(p, 700); ok('none found is said', await p.getByText('No address found').isVisible())
      await p.keyboard.press('Tab'); await settle(p, 400); ok('left: what was typed is the street', (await shut(p)) && (await val(p, 'line1')) === 'nowhere' && (await last(p)).line1 === 'nowhere')
      await type(p, 'country', 'france'); await p.keyboard.press('Enter'); await settle(p, 400); await type(p, 'line1', 'nowhere'); await settle(p, 700); ok('the same letters in another country are asked again', JSON.stringify((await said(p, 'asked')).at(-1)) === '["nowhere","FR"]', JSON.stringify(await said(p, 'asked')))
      await p.keyboard.press('Escape'); await type(p, 'country', 'germany'); await p.keyboard.press('Enter'); await settle(p, 400); await part(p, 'line1').click(); await p.keyboard.press('ArrowDown'); await settle(p, 700); ok('the same text, opened again under a third: asked for it', JSON.stringify((await said(p, 'asked')).at(-1)) === '["nowhere","DE"]', JSON.stringify((await said(p, 'asked')).slice(-3)))
      await p.keyboard.press('Escape'); await type(p, 'country', 'france'); await p.keyboard.press('Enter'); await settle(p, 400)
      await type(p, 'line1', 'rue'); await settle(p, 700); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 400); ok('a part that the country has not is left out', (await last(p)).region === '' && (await last(p)).city === 'Lyon', JSON.stringify(await last(p)))
      await p.evaluate(() => (window.slow = 20)); await type(p, 'country', 'united states'); await p.keyboard.press('Enter'); await settle(p, 400); await type(p, 'line1', '548'); await settle(p, 700); await p.keyboard.press('Escape'); await type(p, 'country', 'france'); await p.keyboard.press('Enter'); await settle(p, 400)
      await p.evaluate(() => (window.slow = 600)); await part(p, 'line1').click(); await p.keyboard.press('ArrowDown'); await settle(p, 300); ok('never an address of the country before', (await rows(p)).length === 0 && !(await shut(p)), (await rows(p)).join()); await settle(p, 900); await p.keyboard.press('Escape'); await settle(p, 300)
      // The answer that comes too late.
      await p.evaluate(() => (window.slow = 500)); await type(p, 'line1', 'marc'); await settle(p, 350); ok('while it is asked: said', (await p.getByText('Loading').count()) > 0); await part(p, 'line1').fill('ma'); await settle(p, 700); ok('too few letters again: shut, and it stays shut', (await shut(p)))
      await p.evaluate(() => { window.slow = 20; window.fails = true }); await type(p, 'line1', 'marche'); await settle(p, 700); ok('failed: said, with Retry', await p.getByText('Could not load').isVisible())
      const k = (await said(p, 'asked')).length; await p.evaluate(() => (window.fails = false)); await p.keyboard.press('Enter'); await settle(p, 500); ok('Enter asks again', (await said(p, 'asked')).length === k + 1 && !(await p.getByText('Could not load').isVisible().catch(() => false)))
      await p.keyboard.press('Escape'); await settle(p, 300); ok('Escape shuts it and leaves the text', (await shut(p)) && (await val(p, 'line1')) === 'marche')
      await p.done()
      p = await open('address-input/Listed', { nogl: true }); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 400); ok('required: a region from a list too', (await p.locator('[data-address=region] [aria-invalid=true]').count()) === 1)
      await type(p, 'line1', '548'); await settle(p, 700); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 800); ok('filled in: its message goes', (await p.locator('[data-address] [aria-invalid=true]').count()) === 0 && (await shut(p)), await p.evaluate(() => [...document.querySelectorAll('[aria-invalid=true]')].map((e) => e.closest('[data-address]').dataset.address).join()))
      await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 200); ok('sent as its code', JSON.stringify(await said(p, 'sent')).includes('["ship.region","CA"]')); await p.done()
    },
    async (p) => {
      p = await open('address-input/Fetched', { nogl: true })
      const pick = async (n) => { await type(p, 'line1', 'abc'); await settle(p, 500); await p.getByRole('option', { name: `abc ${n}` }).click() }
      await p.evaluate(() => (window.slow = 400)); await pick('one'); await settle(p, 100)
      ok('at once its name, and a mark that it waits', (await val(p, 'line1')) === 'abc one' && (await p.locator('[data-address=line1]').getByRole('status').filter({ hasText: 'Loading' }).count()) === 1)
      await settle(p, 600); ok('then the rest', (await val(p, 'line1')) === 'one street' && (await val(p, 'city')) === 'one town' && (await val(p, 'postalCode')) === '10001', JSON.stringify(await all(p)))
      await pick('one'); await settle(p, 100); await pick('two'); await settle(p, 900); ok('another before it came: the last one counts', (await val(p, 'city')) === 'two town' && (await said(p, 'aborted')).join() === 'one', (await said(p, 'aborted')).join())
      await pick('one'); await settle(p, 60); await type(p, 'city', 'Mine'); await settle(p, 700); ok('written by hand meanwhile: that stays', (await val(p, 'city')) === 'Mine' && (await val(p, 'line1')) === 'abc one')
      await pick('bad'); await settle(p, 700); ok('failed: said, and the street stays', (await p.getByText('Could not fill in the rest').isVisible()) && (await val(p, 'line1')) === 'abc bad')
      await type(p, 'city', 'M'); await settle(p, 100); ok('the next letter takes the word away', (await p.getByText('Could not fill in the rest').count()) === 0)
      await pick('worse'); await settle(p, 200); ok('one that throws at once is said too', await p.getByText('Could not fill in the rest').isVisible())
      await pick('plain'); await settle(p, 200); ok('one without an address is the street alone', (await val(p, 'line1')) === 'abc plain' && (await val(p, 'city')) === 'M' && (await p.getByText('Could not fill in the rest').count()) === 0)
      await p.done()
      p = await open('address-input/Refusing', { nogl: true }); await type(p, 'city', 'Rome'); await settle(p, 500); ok('refused: Boston stays', (await val(p, 'city')) === 'Boston', await val(p, 'city'))
      await type(p, 'line1', 'market'); await settle(p, 700); ok('refused in the street too', (await val(p, 'line1')) === '', await val(p, 'line1')); await p.done()
      p = await open('address-input/Late', { nogl: true }); await part(p, 'city').click(); await p.keyboard.type('Tbilisi, Georgia', { delay: 25 }); await settle(p, 700); ok('a parent that answers late loses no letter', (await val(p, 'city')) === 'Tbilisi, Georgia', await val(p, 'city'))
      await type(p, 'line1', 'market'); await settle(p, 900); await p.getByRole('option').first().click(); await settle(p, 700); ok('nor a choice', (await val(p, 'city')) === 'San Francisco' && (await val(p, 'country')) === 'United States', JSON.stringify(await all(p))); await p.done()
    },
    async (p) => {
      p = await open('address-input/InForm', { nogl: true }); const save = p.getByRole('button', { name: 'Save' })
      ok('which may be left empty is said', (await names(p)) === 'Country,Street address,Apartment, floor Optional,City,State,ZIP code', await names(p))
      ok('the browser knows them', (await p.evaluate(() => [...document.querySelectorAll('[data-address]')].map((f) => f.querySelector('input').autocomplete).join())) === 'shipping country,shipping address-line1,shipping address-line2,shipping address-level2,shipping address-level1,shipping postal-code', await p.evaluate(() => [...document.querySelectorAll('[data-address]')].map((f) => f.querySelector('input').autocomplete).join()))
      ok('the labels name them', await p.getByLabel('ZIP code').evaluate((e) => e.matches('[data-address=postalCode] input'))); ok('the legend names the group', (await p.getByRole('group', { name: 'Ship to' }).count()) === 1)
      await save.click(); await settle(p, 400); ok('not sent, the caret at the street, every message seen', (await said(p, 'sent')).length === 0 && (await part(p, 'line1').evaluate((e) => e === document.activeElement)) && (await p.evaluate(() => [...document.querySelectorAll('[data-address]')].filter((f) => f.querySelector('[data-slot=field-error]')?.textContent).map((f) => f.dataset.address).join())) === 'line1,region,postalCode', await p.evaluate(() => [...document.querySelectorAll('[data-address]')].filter((f) => f.querySelector('[data-slot=field-error]')?.textContent).map((f) => f.dataset.address).join()))
      const h = (await said(p, 'heard')).length
      await type(p, 'line1', '548 m'); await settle(p, 700); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter'); await settle(p, 600)
      ok('filled in: the messages go, the form hears it', (await p.evaluate(() => document.querySelectorAll('[data-address][data-invalid], [data-address] [aria-invalid=true]').length)) === 0 && (await said(p, 'heard')).length > h, await p.evaluate(() => [...document.querySelectorAll('[data-address]')].filter((f) => f.matches('[data-invalid]') || f.querySelector('[aria-invalid=true]')).map((f) => f.dataset.address).join()))
      ok('Enter in the list sends nothing', (await said(p, 'sent')).length === 0)
      ok('no list opened by it', await shut(p))
      await save.click(); await settle(p, 300); ok('sent, each part under its own name', JSON.stringify((await said(p, 'sent'))[0]) === '[["ship.country","US"],["ship.line1","548 Market Street"],["ship.line2",""],["ship.city","San Francisco"],["ship.region","California"],["ship.postalCode","94104"]]', JSON.stringify(await said(p, 'sent')))
      await p.getByRole('button', { name: 'Reset' }).click(); await settle(p, 500); ok('reset: as it began, said', JSON.stringify(await all(p)) === '{"country":"United States","line1":"","line2":"","city":"Austin","region":"","postalCode":""}' && (await last(p)).city === 'Austin', JSON.stringify(await all(p)))
      await part(p, 'line1').click(); await p.keyboard.type('1 A St'); await p.keyboard.press('Escape'); await type(p, 'region', 'TX'); await type(p, 'postalCode', '73301'); await p.keyboard.press('Enter'); await settle(p, 300); ok('Enter in a field sends the form', (await said(p, 'sent')).length === 2, JSON.stringify(await said(p, 'sent')))
      await p.evaluate(() => window.off(true)); await settle(p, 200); ok('off by the fieldset around it', await p.evaluate(() => [...document.querySelectorAll('[data-address] input:not([type=hidden])')].every((i) => i.matches(':disabled')))); await p.done()
      // What the browser fills in, one part right after another.
      p = await open('address-input/InForm', { nogl: true }); for (const [n, t] of [['country', 'France'], ['line1', '3 quai du Port'], ['line2', 'B'], ['city', 'Marseille'], ['postalCode', '13002']]) await browser(p, n, t); await settle(p, 700)
      ok('filled in by the browser: all of it, and no list', JSON.stringify(await last(p)) === '{"country":"FR","line1":"3 quai du Port","line2":"B","city":"Marseille","region":"","postalCode":"13002"}' && (await shut(p)) && (await said(p, 'asked')).length === 0, JSON.stringify(await last(p))); await p.done()
      p = await open('address-input/One', { nogl: true }); ok('one country: none is asked', (await order(p)) === 'line1,line2,postalCode,city' && (await names(p)) === 'Rue,Apartment, floor,Code postal,Ville', await names(p)); await type(p, 'city', 'Lyon'); ok('and it is in the value', (await last(p)).country === 'FR')
      await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 200); ok('and in the form', JSON.stringify(await said(p, 'sent')).includes('["a.country","FR"]')); await p.done()
      p = await open('address-input/Kit', { nogl: true }); await p.getByRole('button', { name: 'Save' }).click(); await settle(p, 600); ok('in a GlassForm each message stands at its part', (await p.locator('[data-address=city]').getByText('No letter gets there.').count()) > 0 && (await p.locator('[data-address=country]').getByText('We do not ship there.').count()) > 0)
      await type(p, 'line1', 'rue'); await settle(p, 700); await p.getByRole('option').first().click(); await settle(p, 900); ok('another address takes its message away, and leaves the one of what it did not change', (await p.locator('[data-address=city][data-invalid], [data-address=city] [aria-invalid=true]').count()) === 0 && (await p.locator('[data-address=country] [aria-invalid=true]').count()) === 1); await p.done()
      p = await open('address-input/ReadOnly', { nogl: true }); await part(p, 'line1').click(); await p.keyboard.type('zzz'); await p.keyboard.press('ArrowDown'); await part(p, 'city').click(); await p.keyboard.type('zzz'); await settle(p, 500); ok('read only: nothing opens or changes', (await shut(p)) && (await said(p)).length === 0 && (await val(p, 'line1')) === '12 Market Street'); await p.done()
      p = await open('address-input/Many', { nogl: true, touch: true, width: 390 }); await part(p, 'line1').tap(); await p.keyboard.type('market'); await settle(p, 700); await p.getByRole('option').nth(1).tap(); await settle(p, 500); ok('a finger', (await val(p, 'city')) === 'Boston'); await p.done()
      p = await open('address-input/Many', { nogl: true, in: 'Dialog' }); await part(p, 'line1').click(); await p.keyboard.type('market'); await settle(p, 700); await p.keyboard.press('Escape'); await settle(p, 400); ok('in a dialog the first Escape shuts the list alone', (await shut(p)) && (await p.getByRole('dialog').isVisible())); await p.done()
    },
  ]
  await Promise.all(parts.map((f) => f()))
}
