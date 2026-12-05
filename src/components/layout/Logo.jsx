import { Link } from 'react-router-dom'
import { site } from '../../data/site'

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className="flex items-center gap-2 sm:gap-2.5" aria-label={`${site.name} — home`}>
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1 shadow-sm sm:size-12">
        <img src="/images/logo-mark.webp" alt="" width="240" height="192" className="h-auto w-full" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-base font-semibold tracking-tight sm:text-xl ${dark ? 'text-emerald' : 'text-white'}`}>Ayush</span>
        <span className="block text-[10px] font-bold tracking-[0.32em] text-amber">TRAVELS</span>
      </span>
    </Link>
  )
}
