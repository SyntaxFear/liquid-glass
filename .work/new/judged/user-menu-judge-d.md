# User Menu, judge-d: 97, one A open
Lines in `glass-user-menu.tsx`.
## A
1. **`GlassUserMenuAccounts defaultValue` does not work**: choose B, open again, A is marked; the content is unmounted on the choice. Take it out (175, 183, 188 and the page's row), since the button's `user` is the parent's anyway.
## B
1. With `details` on glass the picture stands 5 px from the start and 4 from top and bottom: 146, `ps-[3px]` for the glass trigger when `written`.
2. The page: `accounts` takes `statusLabel` too; with `trigger`, "`className`, `label` and `ref` go on it, not here."
