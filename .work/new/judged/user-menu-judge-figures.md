# User Menu, second time, at 8d6b4e51, judge-figures: 98, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 13 / 15 | 5 / 5 |

The A and the B below are gone: the user goes and comes back while the menu is open, the focus stays on "Sign out" and the arrows go on; an account that is busy says so; the dot stands in line. `value={undefined}`: none is marked. Its scenes at 062dbd8d: ALL PASS (47). Looked at: three sizes, glass and plain, light and dark in a Panel, the menu on its way and open.
No repair asked. Motion: I see it in software drawing only, a few frames, and give no more than that for it.

---

# User Menu at 7511251a, judge-figures: 95, one A open
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 14 / 15 | 15 / 15 | 9 / 10 | 12 / 15 | 5 / 5 |

Lines are in `src/components/liquid-glass/glass-user-menu.tsx`.

## A
1. **The focus is lost when the user comes or goes while the menu is open** (180-192). With and without a head the items stand under different parents (`MenuGroup` or none), so all of them mount anew. Seen: End, focus on "Sign out"; `user` from `{…}` to `null`: focus on `<body>`, the arrow keys do nothing; from `null` to a user the same. A session that is found while the menu is open does this. An uncontrolled `defaultValue` of the accounts starts again too (by reading, not tried). Always render the `<MenuGroup>`, and only its label and separator by `known && head`. Without a head the group has no name: check that `aria-labelledby` then points at nothing. Case: focus an item, `setUser(null)`, `setUser({ name })`, the same item has the focus and ArrowUp moves.

## B
1. **The status in the menu has no words** (86, 183, 225): the picture is `aria-hidden`, and only the button names a status. An account that is "busy" is a red mark and nothing else. In `Who`, or beside it: a `sr-only fixed!` span with `statusLabel ?? status`, for the head and for each account.
2. The dot of the chosen account stands 6 px further out than every other end in the menu (separators, shortcuts, Menu's own dot): 224 `px-2!` → `ps-2! pe-3.5!`.
3. The page: the row `GlassUserMenuAccounts accounts` leaves out `statusLabel`.

## Ran
Its own scenes 44 of 44, edges and shoot ALL PASS. My own: every size, glass, plain and with details beside Menu's, on a light panel, a dark one and a card, light, dark, right to left; opened by keys with a frame early in the opening and closing; a parent that renders again, that is 80 ms late, another user while open; width of the page at 500 and 320 on every frame (never wider); `w-full`; the row of a Sidebar as `trigger`; reduced motion at 320.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness. The first frame I caught of the opening was already the open pane (software drawing), so I judged the motion as Menu's own, which it is by the code.

# Again at 91a37102: 98, no A. Passed from me.
A long name with `details` in a grid and in a row of 160 px is cut and the button stays 160 px; a short one keeps its own width. No line over children that are not there (read). Scenes ALL PASS. Nothing new.
