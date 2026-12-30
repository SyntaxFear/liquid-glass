'use client'

import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'

/** A server that makes the file as you wait, and cannot say how long. */
const report = () => new Promise<Blob>((done) => setTimeout(() => done(new Blob(['Day,Ferries\nMonday,12\n'], { type: 'text/csv' })), 2400))

// Where nobody knows how far it is, the ring runs round and the word stands. The words are yours.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GlassDownloadButton label="Export" pendingLabel="Preparing" successLabel="Exported" filename="Ferries.csv" resetAfter={2500} onDownload={report} />
      <GlassDownloadButton material="tinted" className="bg-[#1e6ef4] text-white" label="Get the report" pendingLabel="Preparing" successLabel="Here it is" filename="Report.csv" onDownload={report} />
    </div>
  )
}
