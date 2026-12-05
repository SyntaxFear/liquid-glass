import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'

const change = `
 export async function book(seat: Seat) {
-  const res = await fetch('/api/book?seat=' + seat.id)
+  const res = await fetch('/api/book', {
+    method: 'POST',
+    body: JSON.stringify({ seat: seat.id }),
+  })
   if (!res.ok) throw new Error('Not booked')
   return res.json()
 }
`

// A change, in its own language: the sign before a line says what became of it, and the ground repeats it.
// The button copies the code as it is after the change.
export default function Demo() {
  return <GlassCodeBlock title="book.ts" lang="ts" diff code={change} className="max-w-xl" />
}
