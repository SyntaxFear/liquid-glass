// The two bits of the changelog the site needs at run time as well (content.ts, which has the releases, is not in the browser: see site-data.ts).

export type ChangeKind = 'new' | 'improved' | 'fixed' | 'removed'

export const CHANGE_KINDS: ChangeKind[] = ['new', 'improved', 'fixed', 'removed']

/** "1.3.2" → "1.3": the version people see. The third number is a patch release of it. */
export const minorOf = (version: string) => version.split('.').slice(0, 2).join('.')
