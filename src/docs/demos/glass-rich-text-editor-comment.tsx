import { HugeiconsIcon } from '@hugeicons/react'
import { SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassRichText, GlassRichTextEditor, GlassRichTextEditorTool, useGlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'

/** A tool of your own: it writes at the caret, wherever that was. */
function Emoji() {
  const { insertText } = useGlassRichTextEditor()
  return (
    <GlassEmojiPicker asChild aria-label="Add an emoji" finalFocus="#comment" onEmojiSelect={insertText}>
      <GlassButtonGroupItem aria-label="Add an emoji" className="w-8 px-0!">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassButtonGroupItem>
    </GlassEmojiPicker>
  )
}

// Four tools and one of your own in place of the kit's row, and a limit. Post it: what was written is shown
// by GlassRichText, which needs no editor.
export default function Demo() {
  const [text, setText] = useState('')
  const [posts, setPosts] = useState(['<p>The <strong>new map</strong> is up. Tell me what is missing:</p><ul><li>the back gate</li><li>where the bikes go</li></ul>'])
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      {posts.map((post, i) => (
        <div key={i} className="flex gap-3 text-neutral-900 dark:text-white">
          <GlassAvatar name={i ? 'Noor Haddad' : 'Mateus Lima'} size="md" aria-hidden />
          <div className="min-w-0 flex-1 text-sm leading-5">
            <p className="font-semibold">{i ? 'Noor Haddad' : 'Mateus Lima'}</p>
            <GlassRichText html={post} />
          </div>
        </div>
      ))}
      <GlassRichTextEditor
        id="comment"
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onValueChange={setText}
        maxLength={280}
        rows={2}
        toolbar={
          <div className="flex items-center justify-between gap-2">
            <GlassButtonGroup aria-label="Comment tools">
              <GlassRichTextEditorTool tool="bold" />
              <GlassRichTextEditorTool tool="italic" />
              <GlassRichTextEditorTool tool="bullets" />
              <GlassRichTextEditorTool tool="link" />
              <Emoji />
            </GlassButtonGroup>
            <GlassButton
              disabled={!text}
              onClick={() => {
                setPosts([...posts.slice(-1), text])
                setText('')
              }}
            >
              Post
            </GlassButton>
          </div>
        }
      />
    </div>
  )
}
