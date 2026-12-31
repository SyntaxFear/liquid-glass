# Round 51, hunter 8

A: 1. B: 2.

A | Form | A page that asks twice in one press: `checkValidity()` and then `reportValidity()`, or `checkValidity()` in GlassFormSubmit's `onClick` (a toast "Something is missing") before the submit goes on | The first asking sets `refused`; every `invalid` of the second is then prevented. Where the wrong one has no GlassFieldError (a Checkbox "I agree" or a Select with its own label, a bare GlassInput): no focus, no bubble, no word. The button seems dead. Came with round 50: without its `onInvalidCapture` all pass. With a GlassFieldError it is right (12 of our 13 form demos have one) | glass-form.tsx:132 and 211 | inv2.cjs (3 of 4 fail, twice), off.cjs (before round 50: all pass), patches.cjs (all pass)

B | Form | Same place: the first wrong one is `display: none` | It uses up the turn, and the next one, visible and without GlassFieldError, gets no focus and no bubble. Also from round 50 | glass-form.tsx:211, same patch (`checkVisibility`) | inv.cjs hiddenBare, hiddenPlain

B | Lightbox | Thumbnails in a box that scrolls (Carousel, `overflow-x-auto`, GlassScrollArea) at 1280 px; browse on, close | Where the thumbnail is outside its box but inside the window, the picture flies to a bare place and vanishes, the thumbnail is not brought into view; in a Carousel the focus lands on another picture. The docs promise the opposite | glass-lightbox.tsx:1019 | gal.cjs (6 of 16 fail; with lbp.cjs none)
