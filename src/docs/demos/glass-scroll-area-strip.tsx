import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

/** A flat picture where you would have a photo: a window, and what is seen from it. */
const view = (wall: string, sky: string, far: string, near: string, sun: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 120 80"><path fill="${wall}" d="M0 0h120v80H0z"/><path fill="${sky}" d="M28 12h64v48H28z"/><circle cx="74" cy="26" r="6" fill="${sun}"/><path fill="${far}" d="m28 46 14-13 12 9 14-15 24 21v12H28z"/><path fill="${near}" d="M28 52h64v8H28z"/><path fill="#fff" d="M26 10h68v3H26zm0 49h68v4H26zm0-49h3v52h-3zm65 0h3v52h-3zM58.500 12h3v48h-3z"/></svg>`,
  )}`

const rooms = [
  { name: 'Harbour room', price: '€120', src: view('#e9d8c4', '#a9d6e5', '#7fa3a8', '#2f6f8f', '#fff4d2') },
  { name: 'Room at the back', price: '€95', src: view('#d5dfcf', '#dcebd8', '#8fb08a', '#56805c', '#fff4d2') },
  { name: 'Under the roof', price: '€110', src: view('#e6c9bd', '#f6b38b', '#b0607a', '#6b3f63', '#fff1c9') },
  { name: 'The corner', price: '€140', src: view('#cfd8e6', '#bcd3f0', '#8a9cc4', '#4d5f8f', '#ffffff') },
  { name: 'Garden room', price: '€105', src: view('#e8e0c6', '#cfe8dc', '#9dbd7c', '#5d7f3f', '#fff4d2') },
  { name: 'Old kitchen', price: '€130', src: view('#dccfe0', '#4b3b73', '#7b5a9c', '#31264f', '#ffe2a8') },
]

// Swipe it, or press the buttons: each press moves on by what is seen, and with `snap` a card comes to
// rest at the start. A button is there only while there is more on its side. A wheel over the strip
// goes on scrolling the page.
export default function Demo() {
  return (
    <div className="w-full max-w-xl text-sm leading-5 text-neutral-900 dark:text-white">
      <h3 id="rooms" className="mb-3 text-[17px] leading-6 font-semibold">
        Rooms from 12 June
      </h3>
      <GlassScrollArea orientation="horizontal" arrows snap="start" aria-labelledby="rooms" contentClassName="gap-3">
        {rooms.map(({ name, price, src }) => (
          <figure key={name} className="w-44">
            <img src={src} alt={`The view from the window of ${name}`} className="aspect-[3/2] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 px-1">
              <span className="block font-medium">{name}</span>
              <span className="block text-neutral-600 dark:text-neutral-400">{price} a night</span>
            </figcaption>
          </figure>
        ))}
      </GlassScrollArea>
    </div>
  )
}
