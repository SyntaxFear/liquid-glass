# r54-2
Seen, left: glass over a scene panned by inline style stays old (Card's page: tell it / live). Hide app.
## B1 address-input: what a screen reader hears of its three lists ("2 results", "Loading", "No results") stays English in any language; every other field with a list (Combobox, Country, Font, Time Zone Picker) has `announcement` for it, here the prop falls on the fieldset
Who: a shop that is not in English gives `labels`, `empty`, `loadingLabel`... all it is offered; a blind customer hears English under the street, the country and the state.
Repair: patches.cjs (glass-address-input.tsx: the prop `announcement`, handed to the street, GlassCountryPicker and the region's GlassCombobox) and a row in its page's table. german.tsx/.cjs: 3 fail now, none with it.
Seen, left (UI SDK's): a failed search is also heard as "No results", and nothing is heard once Retry has found some (p2.cjs); same in Combobox.
The component's own scenes pass with the repair but for UI SDK's `query` warning in InForm (listed, round 26).
No A. Apps: fest.tsx (festival), hide.tsx (camera in a bird hide), press.tsx (card printer), claim.tsx (insurer's desk).
