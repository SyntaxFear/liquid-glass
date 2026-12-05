'use client'

// How a file looks wherever the kit shows one: its picture or the mark of its kind, its name cut in the
// middle, its size in words. Plain, no glass. GlassFileUpload's rows are made of it.
//
//   <GlassFileThumb file={file} />                    // a picture of a picture, the mark of its kind for the rest
//   <GlassFileName name="Boarding pass, Ana Beridze, Tbilisi to Lisbon.pdf" />   // Boarding pass, Ana Ber…bon.pdf
//   formatFileSize(file.size)                         // 2.4 MB
//
// `file` is a File of the browser's, or what your server knows of one (`{ name, type }`, with `src` for
// its picture). COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { useEffect, useState, type HTMLAttributes } from 'react'

import { TONE, type GlassTone } from './glass-parts'

export { formatFileSize } from '@ui-sdk/react/file-input'

/** A file, as far as showing it needs: a File of the browser's, or a name and a type from your server. */
export type GlassFileLike = { name: string; type?: string }
export type GlassFileKind = 'image' | 'video' | 'audio' | 'pdf' | 'text' | 'sheet' | 'slides' | 'code' | 'archive' | 'other'

const ENDINGS: Partial<Record<GlassFileKind, string>> = {
  image: 'jpg jpeg png gif webp avif heic heif svg bmp tif tiff ico',
  video: 'mp4 mov webm m4v mkv avi',
  audio: 'mp3 wav m4a aac flac ogg oga opus aiff',
  pdf: 'pdf',
  text: 'txt md rtf doc docx odt pages epub',
  sheet: 'csv tsv xls xlsx ods numbers',
  slides: 'ppt pptx odp key',
  code: 'js jsx ts tsx json html css xml yml yaml py rb go rs java kt swift c h cpp sh sql php',
  archive: 'zip rar 7z tar gz tgz bz2 xz dmg iso',
}
const KIND_OF = new Map(Object.entries(ENDINGS).flatMap(([kind, endings]) => endings.split(' ').map((ending) => [ending, kind as GlassFileKind] as const)))
/** For a name with no ending, or one that says nothing. (The first that matches.) */
const TYPES: [RegExp, GlassFileKind][] = [
  [/^image\//, 'image'],
  [/^video\//, 'video'],
  [/^audio\//, 'audio'],
  [/pdf$/, 'pdf'],
  [/sheet|excel|csv/, 'sheet'],
  [/presentation|powerpoint/, 'slides'],
  [/zip|compressed|tar$/, 'archive'],
  [/json|javascript|html|css|xml$/, 'code'],
  [/^text\/|word|document/, 'text'],
]

/** The ending of a name, without its dot and in small letters: `pdf`. Empty where there is none. */
export const fileEnding = (name: string) => /[^.]\.([^.\s]{1,8})$/.exec(name)?.[1].toLowerCase() ?? ''

/** What kind of file it is. The ending decides before the type: a browser takes `.ts` for a film, and Windows a `.csv` for Excel's. */
export function fileKind({ name, type = '' }: GlassFileLike): GlassFileKind {
  return KIND_OF.get(fileEnding(name)) ?? TYPES.find(([test]) => test.test(type))?.[1] ?? 'other'
}

// ── The name ────────────────────────────────────────────────────────────────

/** The letters as they are seen: an accent stays on its letter. */
const lettersOf = (name: string) => name.match(/\P{M}\p{M}*(?:\u200d\P{M}\p{M}*)*/gu) ?? []
/** How many of the last letters always show: the ending and four before it, where numbers and versions stand. */
const tailOf = (name: string) => {
  const ending = fileEnding(name)
  return ending ? ending.length + 5 : 4
}

/** The name in `most` letters at most, cut in the middle, for a sentence or a label: `IMG_2041, the old…rbour.jpeg`. */
export function cutFileName(name: string, most = 32) {
  const letters = lettersOf(name)
  if (letters.length <= most) return name
  const tail = Math.min(tailOf(name), most - 2)
  return `${letters.slice(0, most - 1 - tail).join('')}…${letters.slice(-tail).join('')}`
}

/** A name on one line that is cut in its middle where there is no room for it, so its ending is always there. */
export function GlassFileName({ name, className = '', ...rest }: { /** The whole name. */ name: string; className?: string } & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>) {
  const letters = lettersOf(name)
  const at = Math.max(0, letters.length - tailOf(name))
  return (
    // (In the direction of its own letters, or its two halves would change places on a page that runs the other way.)
    <span dir="auto" title={name} className={`relative flex w-fit max-w-full min-w-0 ${className}`} {...rest}>
      <span className="sr-only">{name}</span>
      <span aria-hidden className="overflow-hidden text-ellipsis whitespace-pre">
        {letters.slice(0, at).join('')}
      </span>
      <span aria-hidden className="shrink-0 whitespace-pre">
        {letters.slice(at).join('')}
      </span>
    </span>
  )
}

// ── The picture, or the mark ────────────────────────────────────────────────

const PAGE = 'M13.5 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10zv3a2 2 0 0 0 2 2h3'
const MARKS: Record<GlassFileKind, { path: string; tone: GlassTone }> = {
  image: { path: 'M6 4.5h12A2.5 2.5 0 0 1 20.5 7v10a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 17V7A2.5 2.5 0 0 1 6 4.5M3.5 16.5l4.2-4.2a1.5 1.5 0 0 1 2.1 0l4.7 4.7m-1.5-1.5 1.7-1.7a1.5 1.5 0 0 1 2.1 0l3.7 3.7M15.5 9h.01', tone: 'blue' },
  video: { path: 'M6 5h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 6 5m4.2 4.2v5.6l4.6-2.8z', tone: 'neutral' },
  audio: { path: 'M9 17V6.8a1 1 0 0 1 .8-1l8-1.6a1 1 0 0 1 1.2 1V15M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0', tone: 'neutral' },
  pdf: { path: `${PAGE}M9 13h6M9 16.5h3.5`, tone: 'red' },
  text: { path: `${PAGE}M9 13h6M9 16.5h3.5`, tone: 'blue' },
  sheet: { path: `${PAGE}M9 12.5h6v4.5H9zM12 12.5V17`, tone: 'green' },
  slides: { path: `${PAGE}M9 17v-2.5m3 2.5v-4.5m3 4.5v-3.5`, tone: 'orange' },
  code: { path: `${PAGE}M10.6 12.2l-1.9 2.2 1.9 2.2m2.8-4.4 1.9 2.2-1.9 2.2`, tone: 'neutral' },
  archive: { path: 'M4 9h16v8.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zl1.7-3.4a2 2 0 0 1 1.8-1.1h9a2 2 0 0 1 1.8 1.1L20 9m-10 3.5h4', tone: 'neutral' },
  other: { path: PAGE, tone: 'neutral' },
}

/** An address for what a File holds, for as long as it is shown. Nothing on the server, and nothing for what is not a File. */
export function useFileUrl(file: unknown) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (!(file instanceof Blob)) return
    const next = URL.createObjectURL(file)
    setUrl(next)
    return () => {
      URL.revokeObjectURL(next)
      setUrl(undefined)
    }
  }, [file])
  return url
}

export type GlassFileThumbProps = {
  /** The file, or its name and type. */
  file: GlassFileLike
  /** Its picture, where it is not in the File itself: one on your server, the first page of a document. */
  src?: string
  /** On the tile: its size (`size-*`; 40 px by default) and its corners (`rounded-*`; 10 px). The mark is half as large. */
  className?: string
} & Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'className'>

/** A small square for a file: the picture that it is, or the mark of its kind in the kind's colour. The name beside it says what it is, so a screen reader is not told. */
export function GlassFileThumb({ file, src, className = '', ...rest }: GlassFileThumbProps) {
  const kind = fileKind(file)
  const own = useFileUrl(src === undefined && kind === 'image' ? file : undefined)
  const url = src ?? own
  // (Not every picture can be shown: Chrome does not read a HEIC. Its mark stays then.)
  const [shown, setShown] = useState<string>()
  const { path, tone } = MARKS[kind]
  const has = (what: string) => new RegExp(`(^|\\s)!?(${what})-`).test(className)
  return (
    <span
      aria-hidden
      className={`relative grid shrink-0 place-items-center overflow-hidden ${has('size|w') ? '' : 'size-10'} ${has('rounded') ? '' : 'rounded-[10px]'} ${TONE[tone].wash} ${TONE[tone].text} ${className}`}
      {...rest}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`size-1/2 transition-opacity duration-150 ${url && shown === url ? 'opacity-0' : ''}`}>
        <path d={path} />
      </svg>
      {url && (
        <img
          key={url}
          // (One that the server wrote may be there before anyone listens.)
          ref={(img) => void (img?.complete && img.naturalWidth && setShown(url))}
          src={url}
          alt=""
          decoding="async"
          draggable={false}
          onLoad={() => setShown(url)}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-150 ${shown === url ? '' : 'opacity-0'}`}
        />
      )}
      <span className="absolute inset-0 rounded-[inherit] inset-ring inset-ring-black/8 dark:inset-ring-white/12" />
    </span>
  )
}

export default GlassFileThumb
