---
slug: address-input
title: Address Input
name: GlassAddressInput
file: glass-address-input.tsx
kind: typing
after: phone-input
sdk: Autocomplete
---
## decided
A group of the kit's own fields that knows how addresses are written. What it alone does: which parts a country has, in which order and under which names; the street that finds whole addresses; and one value for all of it.

| Piece | Part |
| --- | --- |
| the group, its name, being off | `GlassFieldset`, `GlassFieldsetLegend` |
| each part, its label and its message | `GlassField`, `GlassFieldLabel`, `GlassFieldError` |
| the country | `GlassCountryPicker` |
| the street with suggestions | UI SDK's Autocomplete (its value is the text) under `GlassFieldList` and `GlassInputGroup` |
| the other parts | `GlassInput`; a region that is chosen, `GlassCombobox` |
| a parent that answers late or refuses | `useAnswers`, on the address written as one text |

Glass: only that of its fields. Left open and decided: it asks no outside service and has none in mind; `loadOptions` is Combobox's, with the country as a third argument. No check of a code's form: a wrong rule keeps somebody from ordering, a wrong code only costs a letter. A code is asked for only where it is certain that there is one. The states of a country are not in it: `regions` takes yours. Another country drops the state, which was the old one's, and the parts it does not have. The apartment stays when another street is chosen: it was written by hand.
## page
```ts
{
    slug: 'address-input',
    group: 'components',
    title: 'Address Input',
    name: 'GlassAddressInput',
    description: 'A postal address, in the fields and the order its country has. The street finds whole addresses as it is typed, and one that is chosen fills in the rest.',
    verb: 'Locate',
    signature: 'The country decides the fields; the street finds the address and fills in the others.',
    hero: 'glass-address-input-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A place where something is sent: a delivery, a bill, a gift.',
          'Customers in more than one country.',
          'You have an address service, or a list of your own, and want its answers under the street.',
        ],
        avoid: [
          'Only the country: use Country Picker.',
          'Only a city or a place by its name: use Combobox.',
          'A point on a map.',
        ],
      },
      { type: 'install', item: 'address-input' },
      {
        type: 'note',
        text: 'The behaviour of the lists (the arrow keys, the form, positioning, ARIA) comes from UI SDK\'s Autocomplete and Combobox, so Address Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'

const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })

<GlassAddressInput
  legend="Shipping address"
  value={address}
  onValueChange={setAddress}
  loadOptions={async (query, signal, country) => {
    const found = await fetch(\`/api/addresses?q=\${encodeURIComponent(query)}&country=\${country ?? ''}\`, { signal })
    return found.json() // [{ value, label, description, address: { line1, city, region, postalCode } }]
  }}
/>`,
      },
      {
        type: 'p',
        text: 'The value is one object: `country` (an ISO code, or `null`), `line1`, `line2`, `city`, `region` and `postalCode`. `onValueChange` always gets the whole of it; what you give may leave parts out.',
      },
      {
        type: 'p',
        text: 'It asks no service itself. `loadOptions` is called once typing rests, from three letters on (`minLength`), with the country that is chosen. An option\'s `address` is what choosing it fills in. Where your service gives that only in a second step, `address` is a function: it is called when the option is chosen, and the field shows that it waits. Whatever is written meanwhile stays, and the answer is dropped.',
      },
      {
        type: 'p',
        text: 'Any text is right as a street: one that is not found is kept as it was typed. When another country is chosen the state is emptied, since it was one of the old country\'s, and so are the parts the new one does not have.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-address-input-form', title: 'In a form' },
      {
        type: 'p',
        text: 'With `name="billing"` the parts are sent as `billing.country`, `billing.line1` and so on, and a message that your server returns for `billing.city` stands under the city. `required` asks for the parts a letter there needs; the others say Optional. `autoComplete="billing"` lets the browser fill in the address it keeps for bills.',
      },
      { type: 'demo', id: 'glass-address-input-regions', title: 'One country, regions from a list' },
      {
        type: 'p',
        text: 'With one country in `countries` none is asked for; it is still in the value and in the form. `regions` are the options of a country\'s state or province, as Combobox takes them. A suggestion or the browser may give the code or the name: both choose it.',
      },
      h('Languages'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `<GlassAddressInput
  labels={{
    country: 'Land', street: 'Straße und Hausnummer', apartment: 'Zusatz', city: 'Ort', town: 'Ort',
    postalCode: 'Postleitzahl', postcode: 'Postleitzahl', zip: 'ZIP Code', state: 'Bundesstaat',
  }}
  optionalLabel="freiwillig"
/>`,
      },
      {
        type: 'p',
        text: 'The names of the countries come in the page\'s language by themselves. The labels are `labels`: `country`, `street` and `apartment`; `city`, `town` and `district` for the city; `region`, `state`, `province`, `county`, `prefecture`, `emirate`, `department` and `governorate` for the region; `postalCode`, `zip`, `postcode`, `pin` and `eircode` for the code. Those you leave out stay English.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'value', type: 'Partial<GlassAddress> | null', description: 'The address (controlled). Parts may be left out; `null` is an empty one.' },
          { name: 'defaultValue', type: 'Partial<GlassAddress> | null', description: 'The address at first, when the fields keep it themselves: `{ country: \'US\' }`.' },
          { name: 'onValueChange', type: '(address: GlassAddress, { option? }) => void', description: 'Called with the whole address on every change, and with the suggestion it came from.' },
          { name: 'loadOptions', type: '(query, signal, country) => Promise<GlassAddressOption[]>', description: 'Finds addresses as the street is typed; `signal` is aborted when the answer is not needed any more. An option is one of Combobox\'s (`value`, `label`, `description`…) with an `address`, or a function that fetches it. Left out, the street is a plain field.' },
          { name: 'minLength', type: 'number', default: '3', description: 'From how many letters on it is asked.' },
          { name: 'regions', type: 'Record<string, GlassFieldOption[]>', description: 'The regions of a country, by its code, where they are to be chosen and not typed.' },
          { name: 'countries / suggested', type: 'string[]', description: 'Only these countries, and the ones that stand first, by their ISO codes, as on Country Picker.' },
          { name: 'suggestedLabel / allLabel', type: 'string', default: "'Suggested', 'All countries'", description: 'The headings in the list of countries.' },
          { name: 'locale', type: 'string', description: 'The language of the countries\' names. Default the page\'s (`<html lang>`).' },
          { name: 'legend', type: 'ReactNode', description: 'The name of the group, over it. Without one, give an `aria-label`.' },
          { name: 'required', type: 'boolean', default: 'false', description: 'The form is not sent without the parts a letter to that country needs.' },
          { name: 'readOnly / disabled', type: 'boolean', default: 'false', description: 'Nothing can be changed; dimmed and not interactive as well.' },
          { name: 'name', type: 'string', description: 'What the form\'s names begin with: `shipping` gives `shipping.city`.' },
          { name: 'autoComplete', type: 'string', description: 'Which of the browser\'s addresses may fill it in: `shipping`, `billing`. `off`: none.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '32, 40 or 48 px tall fields.' },
          { name: 'labels', type: 'Partial<GlassAddressLabels>', description: 'The words over the fields.' },
          { name: 'optionalLabel', type: 'string', default: "'Optional'", description: 'Beside a part that may be left empty while others may not.' },
          { name: 'placeholder', type: 'string', description: 'What the empty street says. Default `Start typing the address` with `loadOptions`, else nothing.' },
          { name: 'empty', type: 'ReactNode', default: "'No address found'", description: 'What the list says when nothing is found.' },
          { name: 'loadingLabel / errorLabel / retryLabel', type: 'string', default: "'Loading', 'Could not load', 'Retry'", description: 'The words while addresses are fetched, and when that failed.' },
          { name: 'fillErrorLabel', type: 'string', default: "'Could not fill in the rest'", description: 'Under the street, when the chosen address could not be fetched.' },
          { name: 'className', type: 'string', description: 'On the group: its width, by default that of what it stands in. From 480 px on short parts stand beside each other.' },
          { name: '…', type: 'fieldset props', description: 'Every other native prop goes to the `<fieldset>`: `aria-label`, `id`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A `<fieldset>` named by its `legend` or `aria-label`; every part has a label of its own.',
          'The street is an input with `role="combobox"` that opens a `listbox`. ↓ and ↑ move through it while the caret stays in the text, Enter takes the highlighted address, Escape shuts the list and leaves the text. With nothing highlighted Enter sends the form, as in any field.',
          'That the rest is on its way, or could not be fetched, is announced.',
          'The parts stand in the page in the order they are seen, so Tab goes through them as they are read.',
          'With reduced motion the lists are there and gone at once; without WebGL2 all of it is plain frosted fields.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'address-input',
    title: 'GlassAddressInput',
    description: 'Locate: a postal address in the fields, the order and the words its country has. The street finds whole addresses as it is typed (yours: it asks no service), and one that is chosen fills in the rest. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-address-input.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'address-input', text: 'Address Input: a postal address in the fields and the order its country has. Your own suggestions stand under the street, and one that is chosen fills in the rest.' },
```
## task
Add a shipping address to my checkout, with suggestions from our address API as the street is typed.
## also
address form|address autocomplete|shipping address|billing address|postal address|street field|places autocomplete
## skill
| Locate | A postal address whose fields follow the country, with suggestions under the street | `GlassAddressInput` | `address-input` |
## imports
| `GlassAddressInput` | `glass-address-input` | `value` / `defaultValue` / `onValueChange` (`{ country, line1, line2, city, region, postalCode }`), `loadOptions(query, signal, country)`, `regions`, `countries`, `suggested`, `legend`, `required`, `name`, `autoComplete`, `labels`, `size` |
## agents
- `glass-address-input.tsx` (locate): the kit's fields in a GlassFieldset. `KINDS` is all it knows of countries: the parts in the order they are written, one letter each (`!` a row of its own, `?` may be left empty), and what they are called; a code is required only where it is certain that there is one. The fields are keyed in one flat grid, so another country moves them and makes none anew: the browser that fills them in keeps hold of them. It keeps the address itself (`own`) and tells `useAnswers` its key. `now` is what holds between two changes of one moment. After a choice the parts that changed say so to the form in a layout effect; one with a list hears it through its field, since `input` or `change` on it opens the list.
## index
export { GlassAddressInput, type GlassAddress, type GlassAddressInputProps, type GlassAddressLabels, type GlassAddressOption, type GlassAddressPart, type GlassLoadAddresses } from './glass-address-input'
## shared
None. It stands on Country Picker (`new100/w2-pickers`), which is merged into this branch.
## edges
- The value: parts left out, `null`, `undefined`, small letters, no country at all, a region by its name, refused (in a plain part and in the street), 120 ms late in a transition with a copy of the object: in the test.
- Data: none found, too few letters, a slow answer after the text was cut, a failed one and Retry, two addresses of one name, an option without an address, one whose address is fetched: in time, too late, failed, thrown at once, overtaken by another choice or by typing.
- Countries: twelve shapes by their parts, order and names; from one to another by hand; one country alone.
- In a form: names, `required`, every message, sent, reset, fieldset off, Enter in the list and in a field, messages of a GlassForm and which of them a choice takes away, the browser's filling in, part after part.
- Pointer, finger, keyboard: a press, a tap, arrows, Enter, Escape (in a Dialog it shuts the list alone), Tab.
- Where it stands: by machine in nine places; 208 px with the longest names; two in a row from 480 px, never three.
- Glass, theme, motion: its fields', by machine.
- React and the server: by machine, and six scenes server against browser.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: 12 of 12. edges: ALL PASS (Basic, Many, Empty, Long). scenes: ALL PASS; six things taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader, a real address service. The browser's own filling in is only imitated. Which countries have codes was looked up in public lists (the EU's list of countries with postal codes, others for the form of the address); what those disagree on is asked for as optional.
