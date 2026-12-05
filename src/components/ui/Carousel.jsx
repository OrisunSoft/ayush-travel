import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

/**
 * Lightweight responsive carousel built on native scroll-snap: swipe on touch,
 * arrow buttons and dots on desktop, keyboard-scrollable, no extra library.
 * With `autoplay` it advances on its own and loops back to the start; it pauses
 * while hovered, focused or touched, when off-screen, and for reduced motion.
 */
export default function Carousel({ children, label, itemClass = 'w-[82%] sm:w-[46%] lg:w-[31.5%]', dark = false, autoplay = false, interval = 3500 }) {
  const slides = Children.toArray(children)
  const track = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false) // user pressed pause
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
    const items = [...el.children]
    const left = el.getBoundingClientRect().left
    let best = 0
    items.forEach((c, i) => {
      if (Math.abs(c.getBoundingClientRect().left - left) < Math.abs(items[best].getBoundingClientRect().left - left)) best = i
    })
    setActive(best)
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(track.current)
    return () => {
      window.removeEventListener('resize', update)
      io.disconnect()
    }
  }, [update])

  const goTo = useCallback((i) => {
    const el = track.current
    const target = el.children[i]
    if (!target) return
    el.scrollTo({ left: target.offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' })
  }, [])

  const scroll = (dir) => {
    const el = track.current
    if (dir > 0 && edges.end) return goTo(0)
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  const running = autoplay && !paused && !stopped && visible && !reduced
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const el = track.current
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) goTo(0)
      else goTo(active + 1)
    }, interval)
    return () => clearInterval(id)
  }, [running, active, interval, goTo])

  const btn = `grid size-12 place-items-center rounded-full border transition disabled:opacity-30 ${
    dark ? 'border-white/25 text-white hover:bg-lime hover:text-emerald hover:border-lime' : 'border-emerald/20 text-emerald hover:bg-emerald hover:text-white'
  }`
  const pause = () => setPaused(true)
  const resume = () => setPaused(false)

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      onTouchStart={pause}
      onTouchEnd={() => setTimeout(resume, 4000)}
    >
      <div
        ref={track}
        onScroll={update}
        tabIndex={0}
        aria-live={running ? 'off' : 'polite'}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {slides.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start ${itemClass}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            {child}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center sm:gap-1" aria-label="Choose slide">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={active === i}
              className="grid h-6 w-4 shrink-0 place-items-center sm:w-6"
            >
              <span className={`block h-2 rounded-full transition-all duration-300 ${active === i ? `w-3.5 sm:w-6 ${dark ? 'bg-lime' : 'bg-emerald'}` : `w-2 ${dark ? 'bg-white/30' : 'bg-emerald/20'}`}`} />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-3">
          {autoplay && !reduced && (
            <button type="button" className={btn} onClick={() => setStopped((s) => !s)} aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}>
              {stopped ? <Play className="size-5" aria-hidden /> : <Pause className="size-5" aria-hidden />}
            </button>
          )}
          <button type="button" className={btn} onClick={() => scroll(-1)} disabled={edges.start} aria-label="Previous slides">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={btn} onClick={() => scroll(1)} aria-label="Next slides">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
