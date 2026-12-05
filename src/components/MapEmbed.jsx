import { useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import { site } from '../data/site'
import Button from './ui/Button'

/**
 * Google Maps embed (no API key needed). The iframe only loads after the user
 * taps it or it scrolls near view (loading="lazy"), keeping first load light.
 */
export default function MapEmbed({ className = '' }) {
  const [active, setActive] = useState(false)
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-emerald/10 ${className}`}>
      <iframe
        title={`Map showing ${site.name}, ${site.area}`}
        src={site.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`absolute inset-0 size-full border-0 ${active ? '' : 'pointer-events-none'}`}
        allowFullScreen
      />
      {!active && (
        <button type="button" onClick={() => setActive(true)} className="absolute inset-0 hidden cursor-pointer items-end justify-start p-4 sm:flex" aria-label="Interact with map">
          <span className="glass-dark rounded-full px-4 py-2 text-xs font-semibold text-white">Click to interact with the map</span>
        </button>
      )}
      <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-3 shadow-[var(--shadow-soft)] sm:left-auto">
        <span className="flex items-center gap-2 text-sm font-semibold text-emerald">
          <MapPin className="size-4 text-amber" aria-hidden /> {site.area}
        </span>
        <Button href={site.mapDirectionsUrl} size="sm" variant="emerald">
          <Navigation className="size-4" aria-hidden /> Directions
        </Button>
      </div>
    </div>
  )
}
