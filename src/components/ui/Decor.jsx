import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

/** Slowly drifting lime/amber glows + dot texture for dark (emerald) sections. */
export function GlowBlobs({ dots = true }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="animate-drift absolute -top-40 -left-32 size-[30rem] rounded-full bg-lime/12 blur-3xl" />
      <div className="animate-drift-slow absolute -right-32 -bottom-48 size-[34rem] rounded-full bg-amber/18 blur-3xl" />
      {dots && <div className="bg-dots-light absolute inset-0" />}
    </div>
  )
}

/** Soft glows for light (ivory/white) sections. */
export function SoftBlobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="animate-drift absolute -top-24 right-[-10rem] size-[26rem] rounded-full bg-lime/20 blur-3xl" />
      <div className="animate-drift-slow absolute bottom-[-12rem] left-[-8rem] size-[24rem] rounded-full bg-amber/15 blur-3xl" />
    </div>
  )
}

/** Infinite scrolling strip of items (duplicated for a seamless loop). */
export function Marquee({ items, className = '', render = (t) => t }) {
  return (
    <div className={`relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <ul className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <li key={i} className="flex items-center gap-3" aria-hidden={i >= items.length}>
            <span className="size-1.5 shrink-0 rounded-full bg-amber" />
            {render(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Counts from 0 to `value` once visible (or once `start` is true when given),
 * and re-animates when `value` changes.
 */
export function CountUp({ value, start, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const go = start ?? inView
  const reduce = useReducedMotion()
  const shown = useRef(0)
  const [text, setText] = useState('0')

  useEffect(() => {
    if (!go) return
    if (reduce) {
      shown.current = value
      setText(value.toLocaleString('en-IN'))
      return
    }
    const controls = animate(shown.current, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        shown.current = v
        setText(Math.round(v).toLocaleString('en-IN'))
      },
    })
    return () => controls.stop()
  }, [go, value, reduce])

  return <span ref={ref} className={className}>{text}</span>
}
