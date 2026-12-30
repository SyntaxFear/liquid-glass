import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

export default function X() { return (<>
<GlassDownloadButton href="/files/map.pdf" />

<GlassDownloadButton
  filename="Film.mp4"
  onDownload={async ({ signal, progress }) => {
    const film = await render({ signal, onProgress: progress })
    return film.blob
  }}
/>

</>) }
