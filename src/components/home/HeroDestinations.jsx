import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock, Pause, Play, Route } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { packages } from '../../data/packages'

// Every destination and pilgrimage yatra, interleaved so the deck mixes both.
const places = destinations.map((d) => ({
  id: `d-${d.id}`,
  name: d.name,
  image: d.image,
  tag: d.category,
  meta: [`~${d.distanceKm} km`, d.duration],
  to: `/destinations/${d.id}`,
}))
const yatras = packages
  .filter((p) => p.type === 'Pilgrimage')
  .map((p) => ({ id: `p-${p.id}`, name: p.title, image: p.image, tag: 'Pilgrimage yatra', meta: [p.days], to: `/tour-packages/${p.id}` }))
export const heroItems = Array.from({ length: Math.max(places.length, yatras.length) }, (_, i) => [places[i], yatras[i]]).flat().filter(Boolean)

const SWIPE = 60
const pad = (n) => String(n).padStart(2, '0')

// Resting pose of the cards behind the front one.
const depthPose = [
  { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 },
  { x: 18, y: 10, rotate: 5, scale: 0.93, opacity: 0.85, zIndex: 20 },
  { x: -15, y: 18, rotate: -6, scale: 0.86, opacity: 0.6, zIndex: 10 },
]

function CardFace({ item, eager, compact = false }) {
  return (
    <>
      <img
        src={`${item.image}-sm.webp`}
        alt={item.name}
        width="600"
        height="400"
        draggable="false"
        loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 size-full object-cover select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald via-emerald/25 to-transparent" />
      <span className={`absolute rounded-full bg-lime font-bold text-emerald ${compact ? 'top-2 left-2 px-2 py-0.5 text-[10px]' : 'top-4 left-4 px-3 py-1 text-xs'}`}>
        {compact ? item.tag.replace('Pilgrimage yatra', 'Yatra') : item.tag}
      </span>
    </>
  )
}

/**
 * Desktop hero showcase: a stack of photo cards for every destination and
 * pilgrimage yatra. Auto-advances, drag/swipe the front card, arrows, pause.
 */
export default function HeroDestinations({ interval = 4200 }) {
  const n = heroItems.length
  const [[index, dir], setState] = useState([0, 1])
  const [hover, setHover] = useState(false)
  const [stopped, setStopped] = useState(false)
  const reduce = useReducedMotion()
  const running = !hover && !stopped && !reduce

  const go = (step) => setState(([i]) => [(i + step + n) % n, step])

  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => go(1), interval)
    return () => clearTimeout(id)
  }, [index, running, interval])

  // Preload the next two images so cards never pop in empty.
  useEffect(() => {
    for (const k of [1, 2, 3]) new Image().src = `${heroItems[(index + k) % n].image}-sm.webp`
  }, [index, n])

  const front = heroItems[index]
  const stack = [2, 1].map((k) => ({ k, item: heroItems[(index + k) % n] }))

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our destinations and pilgrimage yatras"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
      className="select-none"
    >
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[16.5rem]">
        {/* Cards waiting behind */}
        {stack.map(({ k, item }) => (
          <motion.div
            key={item.id}
            aria-hidden
            initial={false}
            animate={depthPose[k]}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-emerald shadow-[var(--shadow-lift)] ring-1 ring-white/20"
          >
            <CardFace item={item} />
          </motion.div>
        ))}

        {/* Front card: draggable */}
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={front.id}
            custom={dir}
            initial={{ ...depthPose[1], opacity: 0.85 }}
            animate={depthPose[0]}
            exit={(d) => ({ x: d > 0 ? -380 : 380, rotate: d > 0 ? -16 : 16, opacity: 0, zIndex: 40, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } })}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.9}
            whileDrag={{ rotate: 0, scale: 1.02 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE || info.velocity.x < -500) go(1)
              else if (info.offset.x > SWIPE || info.velocity.x > 500) go(-1)
            }}
            className="group absolute inset-0 cursor-grab touch-pan-y overflow-hidden rounded-[1.75rem] bg-emerald shadow-[var(--shadow-lift)] ring-1 ring-white/25 active:cursor-grabbing"
          >
            <CardFace item={front} eager />
            <span className="absolute top-4 right-4 rounded-full bg-emerald/70 px-2.5 py-1 text-xs font-semibold text-white tabular-nums backdrop-blur">
              {pad(index + 1)} / {pad(n)}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-4" aria-live={hover ? 'polite' : 'off'}>
              <p className="font-display text-lg leading-tight font-semibold text-white">{front.name}</p>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
                {front.meta[1] ? (
                  <>
                    <span className="flex items-center gap-1"><Route className="size-4" aria-hidden /> {front.meta[0]}</span>
                    <span className="flex items-center gap-1"><Clock className="size-4" aria-hidden /> {front.meta[1]}</span>
                  </>
                ) : (
                  <span className="flex items-center gap-1"><Clock className="size-4" aria-hidden /> {front.meta[0]}</span>
                )}
              </p>
              <Link
                to={front.to}
                draggable="false"
                className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-full bg-white px-3.5 text-sm font-semibold text-emerald transition hover:bg-lime"
              >
                Explore <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="mx-auto mt-6 flex max-w-[16.5rem] items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous place" className="glass grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-lime hover:text-emerald">
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/20" aria-hidden>
          <motion.span
            key={`${index}-${running}`}
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-lime to-amber"
            initial={{ width: running ? '0%' : `${((index + 1) / n) * 100}%` }}
            animate={{ width: running ? '100%' : `${((index + 1) / n) * 100}%` }}
            transition={{ duration: running ? interval / 1000 : 0.3, ease: 'linear' }}
          />
        </div>
        <button type="button" onClick={() => setStopped((s) => !s)} aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'} className="glass grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-lime hover:text-emerald">
          {stopped ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next place" className="glass grid size-10 shrink-0 place-items-center rounded-full text-white transition hover:bg-lime hover:text-emerald">
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
      <p className="mt-3 text-center text-xs text-white/60">Swipe or drag the card · {n} destinations & yatras</p>
    </div>
  )
}

/** Phone/tablet version: swipeable photo strip that also scrolls by itself. */
export function HeroStrip({ interval = 3000 }) {
  const track = useRef(null)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce) return
    const id = setInterval(() => {
      const el = track.current
      if (!el) return
      const card = el.firstElementChild
      const step = card ? card.getBoundingClientRect().width + 12 : 200
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: step, behavior: 'smooth' })
    }, interval)
    return () => clearInterval(id)
  }, [paused, reduce, interval])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our destinations and pilgrimage yatras"
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setTimeout(() => setPaused(false), 5000)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={track} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6">
        {heroItems.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="relative aspect-[4/5] w-[36%] shrink-0 snap-start overflow-hidden rounded-2xl bg-emerald ring-1 ring-white/20 sm:w-[24%]"
          >
            <CardFace item={item} compact />
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="line-clamp-2 font-display text-[15px] leading-tight font-semibold text-white">{item.name}</p>
              <p className="mt-1 text-[11px] text-white/75">{item.meta.join(' · ')}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
