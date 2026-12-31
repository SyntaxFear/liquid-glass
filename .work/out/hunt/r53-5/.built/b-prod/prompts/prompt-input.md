Build the message box of my assistant, with files, a choice of models and a Stop button while it answers.

Use `GlassPromptInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/prompt-input.md (or `get_component` "prompt-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/prompt-input.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassPromptInput, GlassPromptModel, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'

   <GlassPromptInput
     placeholder="Ask anything"
     accept="image/*,.pdf"
     upload={upload}
     voice
     running={answering}
     onStop={stop}
     onSend={({ text, files }) => ask(text, files.map((one) => one.result))}
   >
     <GlassPromptTool icon={<GlobeIcon />} pressed={search} onPressedChange={setSearch}>Search</GlassPromptTool>
     <GlassPromptModel models={models} value={model} onValueChange={setModel} />
   </GlassPromptInput>
   ```

If I turn out to need one of these, use that instead and tell me:
- A plain message with nothing around it: use Textarea with `submitShortcut="enter"`.
- A long text in a form: use Textarea, or Rich Text Editor.
- Looking for something or running a command of the app: use Search, or Command.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
