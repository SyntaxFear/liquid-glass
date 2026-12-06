import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'

/** A flat picture where you would have a photo: the sea, a hill and the sun. */
const picture = (sky: string, sea: string, hill: string, sun: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${sky}" d="M0 0h80v80H0z"/><circle cx="56" cy="26" r="9" fill="${sun}"/><path fill="${hill}" d="M0 58 26 30l20 22 10-9 24 21v16H0z"/><path fill="${sea}" d="M0 60h80v20H0z"/></svg>`
const file = (name: string, type: string, size: number, content = '') => new File([content.padEnd(size)], name, { type })

const papers = [
  file('Old harbour from the ferry.jpeg', 'image/svg+xml', 2_400_000, picture('#f6b38b', '#2f6f8f', '#7b4b3a', '#ffe08a')),
  file('Boarding passes, Ana and Mateo, Tbilisi to Lisbon.pdf', 'application/pdf', 312_000),
  file('Budget.xlsx', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 48_000),
]

/** The server: it takes a few seconds, and loses the budget the first time. */
let lost = false
const send = (file: File, { signal, onProgress }: { signal: AbortSignal; onProgress: (share: number) => void }) =>
  new Promise<void>((done, fail) => {
    let share = 0
    const timer = setInterval(() => {
      share += 0.01 + Math.random() * 0.03
      if (share < 1 && !(file.name === 'Budget.xlsx' && !lost && share > 0.5)) return onProgress(share)
      clearInterval(timer)
      if (share >= 1) return done()
      lost = true
      fail('The connection was lost')
    }, 110)
    signal.addEventListener('abort', () => clearInterval(timer))
  })

// Carry files over the well: the glass swells and leans after the pointer, and its line runs. Let go,
// and they stand under it, each on its way. A long name is cut in the middle, so its ending is always
// there; × stops a file or takes it away, and Retry sends one that failed again.
// Press the well for the browser's own picker, or paste a picture while the focus is in it.
export default function Demo() {
  return <GlassFileUpload multiple accept="image/*,.pdf,.xlsx,.csv" maxSize={10_000_000} hint="Pictures, PDF and tables, up to 10 MB" upload={send} defaultValue={papers} locale="en" />
}
