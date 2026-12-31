Build a board of my tasks with To do, Doing and Done, where moving a card saves its new state.

Use `GlassKanban` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/kanban.md (or `get_component` "kanban" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kanban.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

   const [cards, setCards] = useState([
     { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' },
     { value: 'menu', label: 'Menu for the first night', column: 'doing' },
   ])

   <GlassKanban
     aria-label="Trip to the island"
     columns={[
       { value: 'todo', label: 'To do' },
       { value: 'doing', label: 'Doing', limit: 2 },
       { value: 'done', label: 'Done' },
     ]}
     cards={cards}
     onCardsChange={setCards}
     onMove={(card, to) => save(card, to.column, to.index)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One list to put in order, or two to pass things between: use Sortable List.
- Many things with many values each, to sort and to filter: use Data Table.
- The steps of one task: use Stepper.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
