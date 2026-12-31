Add the frequently asked questions to my pricing page, opened one at a time.

Use `GlassAccordion` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/accordion.md (or `get_component` "accordion" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/accordion.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import {
     GlassAccordion,
     GlassAccordionClose,
     GlassAccordionContent,
     GlassAccordionItem,
     GlassAccordionList,
     GlassAccordionNext,
     GlassAccordionPrevious,
     GlassAccordionTrigger,
   } from '@/components/liquid-glass/glass-accordion'

   <GlassAccordion>
     <GlassAccordionPrevious />
     <GlassAccordionNext />

     <GlassAccordionList>
       <GlassAccordionItem value="salah">
         <GlassAccordionTrigger>Salah</GlassAccordionTrigger>
         <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>
       </GlassAccordionItem>
       <GlassAccordionItem value="sawm">
         <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>
         <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>
       </GlassAccordionItem>
     </GlassAccordionList>

     <GlassAccordionClose />
   </GlassAccordion>
   ```

If I turn out to need one of these, use that instead and tell me:
- Switching between views of the same thing, where one is always shown: use Tabs.
- Actions, or a value to pick: use Menu, Dropdown Menu or Select.
- Content everyone needs to read: do not hide it behind a press.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
