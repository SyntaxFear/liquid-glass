Ask my visitors once about statistics and maps, remember the answer, and load the map only for those who said yes.

Use `GlassCookieConsent` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/cookie-consent.md (or `get_component` "cookie-consent" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/cookie-consent.json https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'

   export function Page() {
     const { choice, ask } = useCookieConsent()
     return (
       <>
         <GlassCookieConsent
           policy={<a href="/privacy">Read more</a>}
           categories={[
             { id: 'necessary', label: 'Necessary', description: 'Your basket, and that you are signed in.', required: true },
             { id: 'statistics', label: 'Statistics', description: 'Which pages are read, without your name.' },
           ]}
         />
         {choice?.statistics && <Statistics />}
         <GlassButton onClick={ask}>Cookies</GlassButton>
       </>
     )
   }
   ```

If I turn out to need one of these, use that instead and tell me:
- A page that keeps nothing but what it needs: say so on its privacy page, and ask nobody.
- A question that must be answered before anything else: use Dialog.
- News for everybody: use Banner.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
