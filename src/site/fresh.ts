// A page that was open while a new version of the site went online asks for files that are gone: each
// version has files of its own names. The page is then loaded anew, where it stood, and has the new ones.

let entry = ''
/** client.tsx says which file the site was started from: every page of a version names it. */
export const startedFrom = (url: string) => void (entry = new URL(url).pathname)

const WHEN = 'liquid-glass-renewed'
let checking: Promise<boolean> | undefined

/** Whether the site that is online is another than the one this page came from. */
const isOld = () =>
  (checking ??= fetch('/', { cache: 'no-store' })
    .then(async (r) => r.ok && !(await r.text()).includes(entry))
    .catch(() => false)
    .finally(() => (checking = undefined)))

/**
 * For whatever could not be fetched and is to be seen now. Where a new version is the reason the page
 * is loaded anew, and nothing is answered any more (`keep` is called just before: what is to be there
 * again). Else false: there is no connection, or it was a slip, and it can be tried again.
 */
export async function renewed(keep?: () => void): Promise<boolean> {
  if (!entry || !(await isOld())) return false
  try {
    // (Never twice in a row: a server that has not caught up would have it load for ever.)
    if (Date.now() - Number(sessionStorage.getItem(WHEN)) < 20_000) return false
    sessionStorage.setItem(WHEN, String(Date.now()))
    keep?.()
  } catch {
    return false
  }
  location.reload()
  return new Promise(() => {})
}
