import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import MegaMenu from './MegaMenu'
import { useQuickEnquiry } from '../QuickEnquiry'
import { navLinks, site } from '../../data/site'
import Button from '../ui/Button'
import Logo from './Logo'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const openQuick = useQuickEnquiry()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMega(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setMega(false)}>
      <div className="bg-lime text-emerald">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2">
          <a href={site.phoneHref} className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap sm:gap-1.5 sm:text-sm">
            <Phone className="size-3 shrink-0 sm:size-3.5" aria-hidden />
            {site.phoneDisplay}
          </a>
          <span className="hidden h-4 w-px bg-emerald/20 sm:block" aria-hidden />
          <a href={site.alternatePhoneHref} className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap sm:gap-1.5 sm:text-sm">
            <Phone className="size-3 shrink-0 sm:size-3.5" aria-hidden />
            {site.alternatePhoneDisplay}
          </a>
          {site.email && (
            <>
              <span className="hidden h-4 w-px bg-emerald/20 sm:block" aria-hidden />
              <a href={`mailto:${site.email}`} className="inline-flex min-w-0 max-w-full items-center gap-1 text-xs font-medium sm:gap-1.5 sm:text-sm">
                <Mail className="size-3 shrink-0 sm:size-3.5" aria-hidden />
                <span className="wrap-break-word">{site.email.replace('@', '@\u200b')}</span>
              </a>
            </>
          )}
        </div>
      </div>
      <div className="px-3 pt-2 sm:px-5 sm:pt-3">
      <motion.nav
        aria-label="Main"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`relative mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-2 transition-all duration-500 sm:pl-3 ${
          scrolled || open ? 'glass-dark shadow-[var(--shadow-soft)]' : 'glass'
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks
            .filter((l) => l.desktop !== false)
            .map((l) => (
              <li key={l.to} className="flex items-center" onMouseEnter={() => setMega(l.to === '/bus-services')}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `relative rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-3.5 ${
                      isActive ? 'text-emerald' : 'text-white/85 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-lime" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                      )}
                      {l.label}
                    </>
                  )}
                </NavLink>
                {l.to === '/bus-services' && (
                  <button type="button" onClick={() => setMega((m) => !m)} aria-expanded={mega} aria-controls="mega-menu" aria-label="Show fleet, services and routes" className="-ml-2 grid size-7 place-items-center rounded-full text-white/80 hover:text-white">
                    <ChevronDown className={`size-4 transition-transform ${mega ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                )}
              </li>
            ))}
        </ul>
        <MegaMenu open={mega} onClose={() => setMega(false)} />

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button type="button" size="sm" onClick={() => openQuick()}>
              Plan Your Trip
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-10 place-items-center rounded-full bg-lime text-emerald lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark mx-auto mt-3 max-h-[calc(100dvh-14rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-3xl p-3 sm:p-4 lg:hidden"
          >
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.04 } } }}>
              {navLinks.map((l) => (
                <motion.li key={l.to} variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-10 items-center rounded-xl px-3 text-base font-medium sm:min-h-12 sm:rounded-2xl sm:px-4 sm:text-lg ${isActive ? 'bg-lime text-emerald' : 'text-white hover:bg-white/10'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-3 space-y-0.5 border-t border-white/10 pt-3 text-sm sm:mt-4 sm:space-y-1 sm:pt-4">
              <a href={site.phoneHref} className="flex min-h-10 items-center gap-2 rounded-xl px-3 text-white hover:bg-white/10 sm:min-h-12 sm:gap-3 sm:rounded-2xl sm:px-4">
                <Phone className="size-4 text-lime" aria-hidden /> {site.phoneDisplay}
              </a>
              <a href={site.alternatePhoneHref} className="flex min-h-10 items-center gap-2 rounded-xl px-3 text-white hover:bg-white/10 sm:min-h-12 sm:gap-3 sm:rounded-2xl sm:px-4">
                <Phone className="size-4 text-lime" aria-hidden /> {site.alternatePhoneDisplay}
              </a>
              {site.email && (
                <a href={`mailto:${site.email}`} className="flex min-h-10 items-start gap-2 rounded-xl px-3 py-2 text-white hover:bg-white/10 sm:min-h-12 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden />
                  <span className="min-w-0 wrap-break-word">{site.email.replace('@', '@\u200b')}</span>
                </a>
              )}
            </div>
            <div className="sticky bottom-0 z-10 -mx-3 mt-1 bg-emerald/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:-mx-4 sm:mt-2 sm:px-4 sm:pt-3 sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <Button type="button" size="sm" className="!min-h-10 !px-4 !py-2 !text-sm sm:!min-h-11 sm:!px-4 sm:!py-2.5" onClick={() => { setOpen(false); openQuick() }}>Plan Your Trip</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </header>
  )
}
