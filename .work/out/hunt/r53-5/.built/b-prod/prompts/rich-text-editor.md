Add an editor for posts with headings, lists, quotes and links, and show the saved text on the post's page.

Use `GlassRichTextEditor` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/rich-text-editor.md (or `get_component` "rich-text-editor" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rich-text-editor.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassRichText, GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

   const [html, setHtml] = useState('')

   <GlassField name="post">
     <GlassFieldLabel>What happened</GlassFieldLabel>
     <GlassRichTextEditor required value={html} onValueChange={setHtml} maxLength={2000} />
     <GlassFieldError match="valueMissing">Write something first.</GlassFieldError>
   </GlassField>

   // Where it is read:
   <GlassRichText html={post.html} />
   ```

If I turn out to need one of these, use that instead and tell me:
- Plain words, a note or a message: use Textarea.
- What is asked of an assistant: use Prompt Input.
- Pictures, tables or several people writing at once: take a full editor such as Tiptap.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
