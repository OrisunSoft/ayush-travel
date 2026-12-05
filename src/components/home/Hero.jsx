import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import HeroDestinations, { HeroStrip } from './HeroDestinations'
import { useQuickEnquiry } from '../QuickEnquiry'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Bus, MapPin, Users } from 'lucide-react'
import Button from '../ui/Button'
import { GoogleIcon } from '../ui/BrandIcons'
import { CountUp } from '../ui/Decor'
import { site } from '../../data/site'

gsap.registerPlugin(ScrollTrigger)

const headline = ['Your', 'Next', 'Adventure', 'Awaits.']

// Facts taken from the official Ayush Travels poster — no invented numbers.
const trust = [
  { icon: Bus, value: '4', label: 'Vehicle types' },
  { icon: Users, value: '12–25', label: 'Seats per vehicle' },
  { icon: MapPin, value: 'Kothrud', label: 'Pune based' },
]

/**
 * Picks the hero video size for this screen: 1080p for large screens, 720p for
 * phones/tablets, or null (poster only) for reduced motion and data-saver.
 */
function useHeroVideo() {
  const [quality, setQuality] = useState(null)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = navigator.connection?.saveData
    if (reduce || saveData) return
    const px = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2)
    setQuality(px > 1400 ? '1080' : '720')
  }, [])
  return quality
}

export default function Hero() {
  const root = useRef(null)
  const video = useRef(null)
  const quality = useHeroVideo()
  const openQuick = useQuickEnquiry()
  const playVideo = Boolean(quality)

  // Cinematic entrance + scroll parallax. Skipped entirely for reduced motion.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root.current)
    mm.add(
      {
        desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        phone: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
      const { desktop } = ctx.conditions
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      // On phones the video ends at scale 1 so the whole frame stays visible.
      tl.fromTo('[data-hero-media]', { scale: desktop ? 1.18 : 1.1 }, { scale: desktop ? 1.04 : 1, duration: 2.6, ease: 'power2.out' })
        .from('[data-hero-overlay]', { opacity: 1, duration: 1.4 }, 0)
        .from('[data-hero-eyebrow]', { y: 20, opacity: 0, duration: 0.8 }, 0.5)
        .from('[data-hero-word]', { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.09, ease: 'expo.out' }, 0.6)
        .from('[data-hero-sub]', { y: 24, opacity: 0, duration: 0.9 }, 1.1)
        .from('[data-hero-cta] > *', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, 1.25)
        .from('[data-hero-card]', { x: 60, opacity: 0, duration: 1.1 }, 1.3)
        .from('[data-hero-trust] > *', { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, 1.5)

      if (desktop) {
        gsap.to('[data-hero-media]', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      }
      gsap.to('[data-hero-content]', {
        yPercent: -12,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      },
    )
    return () => mm.revert()
  }, [])

  // On phones the video sits just below the fixed header; track its real height (the contact bar can wrap).
  useEffect(() => {
    const header = document.querySelector('header')
    if (!header || !root.current) return
    const set = () => root.current?.style.setProperty('--hdr', `${header.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(header)
    return () => ro.disconnect()
  }, [])

  // Pause the video when the hero is off-screen to save battery and CPU.
  useEffect(() => {
    const v = video.current
    if (!v || !playVideo) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [playVideo])

  return (
    <section ref={root} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-emerald text-white" aria-label="Welcome">
      <div data-hero-media className="absolute inset-x-0 top-[var(--hdr,8rem)] -z-20 aspect-video overflow-hidden will-change-transform md:inset-0 md:aspect-auto">
        {playVideo ? (
          <video
            ref={video}
            className="size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-poster.webp"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src={`/videos/hero-${quality}.webm`} type="video/webm" />
            <source src={`/videos/hero-${quality}.mp4`} type="video/mp4" />
          </video>
        ) : (
          <img src="/images/hero-poster.webp" alt="" className="size-full object-cover" width="1920" height="1080" />
        )}
      </div>
      <div data-hero-overlay aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-emerald/90 via-emerald/55 to-emerald/15 md:block" />
      <div aria-hidden className="absolute inset-x-0 top-[var(--hdr,8rem)] -z-10 aspect-video bg-gradient-to-b from-transparent via-transparent to-emerald md:hidden" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-emerald/85 to-transparent" />

      <div data-hero-content className="container-x flex flex-1 flex-col justify-center pt-[calc(var(--hdr,8rem)+56.25vw+0.5rem)] pb-10 md:pt-44 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p data-hero-eyebrow className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-white sm:text-sm">
              <span className="size-2 rounded-full bg-lime" aria-hidden /> {site.tagline}
            </p>
            <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-semibold sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
              {headline.map((w, i) => (
                <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span data-hero-word className={`inline-block ${i === 2 ? 'text-gradient-light italic' : ''}`}>
                    {w}
                  </span>
                  {i < headline.length - 1 && ' '}
                </span>
              ))}
            </h1>
            <p data-hero-sub className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Discover incredible destinations, comfortable bus journeys and unforgettable holiday experiences. Let us make every journey memorable.
            </p>
            <div data-hero-cta className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/destinations" size="lg">
                Explore Destinations <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
              </Button>
              <Button type="button" onClick={() => openQuick()} variant="ghost" size="lg">
                Plan Your Journey
              </Button>
            </div>
            <div data-hero-card className="mt-10 lg:hidden">
              <HeroStrip />
            </div>
          </div>

          <div className="hidden lg:col-span-4 lg:block">
            <div data-hero-card>
              <HeroDestinations />
            </div>
          </div>
        </div>

        {/* Trust bar: one glass strip, icon badges, dividers between items */}
        <div data-hero-trust className="glass mt-10 grid grid-cols-2 gap-1 rounded-[1.5rem] p-1.5 shadow-[var(--shadow-lift)] sm:grid-cols-4 lg:mt-14 lg:max-w-4xl">
          {trust.map(({ icon: Icon, value, label }, i) => (
            <div key={label} className={`shine group flex items-center gap-2.5 rounded-[1.1rem] px-2.5 py-3 sm:gap-3 transition-colors hover:bg-white/10 sm:px-4 ${i > 0 ? 'sm:border-l sm:border-white/10 sm:rounded-l-none' : ''}`}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lime text-emerald sm:size-10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <Icon className="size-5" aria-hidden />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="font-display text-lg font-semibold sm:text-xl">{/^\d+$/.test(value) ? <CountUp value={Number(value)} /> : value}</p>
                <p className="text-[11px] text-white/70 sm:text-xs">{label}</p>
              </div>
            </div>
          ))}
          <a
            href={site.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shine group flex items-center gap-2.5 rounded-[1.1rem] bg-white/10 px-2.5 py-3 sm:gap-3 transition-colors hover:bg-white/20 sm:px-4"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-emerald sm:size-10 transition-transform duration-300 group-hover:scale-110">
              <GoogleIcon className="size-5" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="flex items-center gap-1 text-sm font-semibold">
                Google reviews <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </p>
              <p className="text-[11px] text-white/70 sm:text-xs">5.0 · Guest stories</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
