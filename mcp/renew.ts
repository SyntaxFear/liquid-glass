// npx keeps a package that comes from an address for good: it never looks whether another one lies there
// by now, so an agent connected once would read the same docs for ever. The server therefore asks the
// site, once, beside its work, which version is out. Where there is a newer one it takes its own copy out
// of npx's cache, and the next start fetches the new one; this run goes on, since all of it is in memory.
// It sends nothing but the request. Without a network, or run from anywhere else, nothing happens.
import { rmSync } from 'node:fs'
import { dirname } from 'node:path'

/** Only what npx itself put there: `…/_npx/<hash>/node_modules/liquid-glass-mcp/server.mjs`. */
const CACHED = /[\\/]_npx[\\/][^\\/]+[\\/]node_modules[\\/]liquid-glass-mcp[\\/]server\.mjs$/

/** Whether `a` came out after `b`: "4.31" after "4.30.9". */
export function newer(a: string, b: string) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number))
  if (x.some(Number.isNaN)) return false
  const at = [0, 1, 2].find((i) => (x[i] ?? 0) !== (y[i] ?? 0))
  return at !== undefined && (x[at] ?? 0) > (y[at] ?? 0)
}

export async function renew(self: string, version: string, address: string) {
  if (!CACHED.test(self)) return
  try {
    const out = (await (await fetch(address, { signal: AbortSignal.timeout(5000) })).json()) as { version?: unknown }
    if (typeof out.version === 'string' && newer(out.version, version)) rmSync(dirname(self), { recursive: true, force: true })
  } catch {
    // Not reached, or not allowed to: the next start asks again.
  }
}
