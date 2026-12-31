Show a ticket on a phone: what it is for, when and which seat, and the code that is scanned at the door.

Use `GlassTicket` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/ticket.md (or `get_component` "ticket" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/ticket.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTicket } from '@/components/liquid-glass/glass-ticket'

   <GlassTicket
     title="Night of the Tides"
     description="Harbour Hall, main floor"
     details={[
       { label: 'Date', value: '14 Feb' },
       { label: 'Doors', value: '19:30' },
       { label: 'Seat', value: 'C 12' },
     ]}
     code="https://harbourhall.example/t/48213"
     number="NT-48213"
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A code for a discount: use Coupon.
- What was paid for it: use Receipt.
- A link for a camera and nothing else: use QR Code.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
