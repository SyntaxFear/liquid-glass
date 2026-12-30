# Round 42, list 3
workspace-switcher: none (team.cjs: a ledger with navbar, bell, account menu, tree table, slow server; says.cjs space).
B1 tilt-card | who opens a Select, a Menu or a Popover from a control on the card and goes along its rows with the mouse | the card goes on leaning after the pointer although it is over the open list, so the list slides to and fro by 15 px and changes its width by 22 px under the hand | glass-tilt-card.tsx `follow`: a target in a `[popover], dialog` that is in the card is not the card: rest (patches.cjs 1, tried) | tilt2.cjs
product-card, magnifier, coupon, ticket, address-input: none (shop.cjs: a shop from grid to ticket, desktop and phone; says2.cjs).
B2 notification-center (useToastNotifications) | a developer who keeps the toasts with the hook and adds the news of his server to them, once it has answered | the second of the pair looks like a state's setter, but `setNews((now) => [...now, ...theirs])` throws ("next.filter is not a function", TypeScript refuses it), and `setNews([...news, ...theirs])` after an `await` puts back the list from before: what was said meanwhile is gone from the bell, and its toast from the screen | glass-notification-center.tsx `change` in useToastNotifications: take a function too, `if (typeof next === 'function') return setItems(next)` (patches.cjs 2, tried), and one sentence on the page | hook.cjs; ops.cjs hook
tree-table, flow-diagram, gauge, word-cloud: none (ops.cjs: a plant with live gauges, a flow and news; ops.cjs tree; lay.cjs).

## virtual-keyboard: none
Kiosk check-in (mouse 1080, finger 390, arrow keys alone), second keyboard in a dialog; real glass 1080 light, 390 dark.

## A? (Dialog and Sheet, not in my list; met in the kiosk page): the focus is lost after a dialog opened by one's own `open` whose field has `autoFocus`
Keyboard (and mouse) visitor: button `onClick` -> `open`, GlassInput `autoFocus` inside, Escape: focus on BODY, the next Tab starts at the top of the page. Docs (content.ts:18685): "after it closes (default: where it was)".
Without `autoFocus`, or with GlassDialogTrigger, the focus comes back. React focuses the field in its commit, before UI SDK notes what had the focus.
glass-dialog.tsx:161-190 (`taken`, `useOpener.finalFocus`): repair is patches.cjs entries 3 and 4. Scripts auto.cjs (4 FAIL in main, ALL PASS with patch), back.cjs.
