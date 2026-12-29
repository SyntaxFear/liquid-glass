# r30-8 (repairs of round 29, the sweep). Repairs: patches.cjs
A: none.
B1 otp-input (old, docs3 has it too): the box hangs on the baseline of what is in its cells. In a plain block (`<div><GlassOtpInput/></div>`) what stands below jumps 6 px as the empty code gets the focus; beside it in running text 14 to 18 px, and a press on a button there can miss (the click lands on the form). line.cjs (4 fail, all pass with it); rp.cjs S=Otp3. glass-otp-input.tsx:217, `items-center` -> `items-center align-middle`.
B2 icon-picker (GlassIconPanel, from round 29's own repair): in `<fieldset disabled>` the row of groups dims twice, 0.16 where `disabled` gives 0.4. rp.cjs S=Sets. glass-icon-picker.tsx:270, add `in-[fieldset:disabled]:[&_:disabled]:opacity-100!`.
Seen, left: Icon Panel and Gradient Panel in the first `legend` of a fieldset that is off look off (and Icon Panel takes no press), though a browser leaves what is in a legend on.
