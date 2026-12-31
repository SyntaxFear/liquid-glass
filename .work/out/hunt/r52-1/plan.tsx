import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const Plan = () => <svg viewBox="0 0 480 260" role="img" aria-label="The two halls" className="block w-full bg-[#e4ebf2] text-[#3d5066]">
  <path d="M40 30h400v200H40zM240 30v80M240 160v70" fill="none" className="stroke-current stroke-6" />
  <text x="140" y="120" textAnchor="middle" className="fill-current text-[12px] font-semibold">Hall of ships</text>
  <text x="340" y="120" className="fill-current text-[12px] font-semibold" textAnchor="middle">Hall of maps</text>
  <g className="hidden"><rect x="60" y="150" width="140" height="60" fill="red" /></g>
  <rect x="280" y="150" width="120" height="50" className="fill-[#0088ff] opacity-20" />
</svg>
export function Classes() { return <main className="p-6"><div className="w-[640px]"><GlassMagnifier size="lg" zoom={2}><Plan /></GlassMagnifier></div></main> }
export function Under() { return <main className="p-6"><div className="relative w-[640px]"><Plan /><GlassCard surface="clear" className="absolute inset-x-6 top-24 h-52" /></div></main> }
