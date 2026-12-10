import './blobs'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import './app.css'
import { GROUPS, type Entry } from './groups'

const stills = import.meta.glob<string>('./stills/*.webp', { eager: true, import: 'default' })
const demos = import.meta.glob<{ default: ComponentType }>('@demos/*.tsx', { eager: true })
const file = (e: Entry) => e.demo ?? `glass-${e.slug}-basic`
const demoOf = (e: Entry) => Object.entries(demos).find(([path]) => path.endsWith(`/${file(e)}.tsx`))?.[1].default

/** A demo is on the page only while its tile is near the window: a hundred of them at once would be a hundred canvases. It keeps the height it had. */
function Stage({ entry }: { entry: Entry }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const height = useRef(0)
  useEffect(() => {
    const el = box.current!
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && el.childElementCount) height.current = el.offsetHeight
        // (Whatever is open in it, or has the focus, stays.)
        if (e.isIntersecting || !el.contains(document.activeElement)) setNear(e.isIntersecting)
      },
      { rootMargin: '900px 0px' },
    )
    seen.observe(el)
    return () => seen.disconnect()
  }, [])
  const Demo = demoOf(entry)
  return (
    <div ref={box} className="stage" style={near ? undefined : { minHeight: height.current || undefined }}>
      {near && Demo && <Demo />}
    </div>
  )
}

function Tile(entry: Entry) {
  const { slug, name, does, open, docs, ours, wide } = entry
  const picture = (theme: string) => stills[`./stills/${slug}-${theme}.webp`]
  return (
    <article className="tile" id={slug} data-opens={open || undefined} data-wide={wide || undefined}>
      <Stage entry={entry} />
      {open && picture('light') && (
        <figure data-glass-skip="">
          <figcaption>{open}</figcaption>
          {(['light', 'dark'] as const).map((theme) => (
            <img key={theme} className={theme} src={picture(theme)} alt={`${name}: ${open.toLowerCase()}`} />
          ))}
        </figure>
      )}
      <footer>
        <h3>
          {ours === false && docs !== false ? <a href={`https://liquidglass.onemorethink.dev/docs/${slug}`}>{name}</a> : name}
          {ours !== false && <span className="new">New</span>}
        </h3>
        <p>{does}</p>
      </footer>
    </article>
  )
}

function Jump() {
  const [at, setAt] = useState(GROUPS[0].id)
  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: '-80px 0px -75% 0px' })
    GROUPS.forEach((g) => seen.observe(document.getElementById(g.id)!))
    return () => seen.disconnect()
  }, [])
  // On a phone the row is wider than the screen: it follows the group you are in. (Its own scroll, not scrollIntoView: that would move the page too.)
  const row = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const box = row.current, link = box?.querySelector<HTMLElement>('[aria-current]')
    if (box && link) box.scrollTo({ left: link.offsetLeft - (box.clientWidth - link.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }, [at])
  return (
    <nav className="jump" aria-label="Groups">
      <div className="wrap" ref={row}>
        {GROUPS.map((g) => (
          <a key={g.id} href={`#${g.id}`} aria-current={at === g.id ? 'true' : undefined}>
            {g.title} <small>{g.items.length}</small>
          </a>
        ))}
      </div>
    </nav>
  )
}

function Page() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const groups = GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => !q || `${i.name} ${i.does}`.toLowerCase().includes(q)) }))
  const found = groups.reduce((n, g) => n + g.items.length, 0)
  return (
    <>
      <div className="wrap find">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a component" aria-label="Find a component" autoComplete="off" />
        <p role="status">{q ? `${found} found` : ''}</p>
      </div>
      <Jump />
      <main>
        {groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-name`} hidden={!g.items.length}>
            <h2 id={`${g.id}-name`} className="wrap group-name">{g.title}</h2>
            <div className="wrap all">{g.items.map((i) => <Tile key={i.slug} {...i} />)}</div>
          </section>
        ))}
        {!found && <p className="wrap none">Nothing by that name.</p>}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<Page />)
