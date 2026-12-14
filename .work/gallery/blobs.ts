// The page runs in a frame that may not fetch, not even its own blobs. Audio Player reads the demo's sound for its waveform: here it gets the blob itself.
const made = new Map<string, Blob>()
const create = URL.createObjectURL.bind(URL), ask = window.fetch.bind(window)
URL.createObjectURL = (of: Blob | MediaSource) => {
  const url = create(of)
  if (of instanceof Blob) made.set(url, of)
  return url
}
window.fetch = (input, init) => {
  const blob = typeof input === 'string' ? made.get(input) : undefined
  return blob ? Promise.resolve(new Response(blob)) : ask(input, init)
}
export {}
