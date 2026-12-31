Let visitors of my clinic's site book a visit: show the free times of the next four weeks and send the one they press.

Use `GlassBookingSlots` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/booking-slots.md (or `get_component` "booking-slots" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/booking-slots.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'

   <GlassBookingSlots
     aria-label="Visit"
     slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }]}
     value={slot}
     onValueChange={setSlot}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Any day and any time: use Date Picker with `withTime`, or Time Picker.
- A week of appointments to look at or to move: use Event Calendar.
- A few times of one day: use Choice Card or Toggle Group.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
