Turn my Send button into one with a list behind a chevron: Send later and Send quietly.

Use `GlassSplitButton` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/split-button.md (or `get_component` "split-button" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/split-button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'

   <GlassSplitButton
     aria-label="Send"
     actions={[
       { value: 'now', label: 'Send', icon: <SendIcon /> },
       { value: 'morning', label: 'Send tomorrow at 9:00', icon: <ClockIcon /> },
       { value: 'quiet', label: 'Send without a sound', icon: <BellOffIcon /> },
     ]}
     onAction={(value) => send(message, value)}
     pendingLabel="Sending"
     menuLabel="Other ways to send"
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Actions that have nothing to do with each other: use Button Group.
- A button that only opens a list, with no usual action: use Dropdown Menu.
- An action done once, whose success should show on the button: use Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
