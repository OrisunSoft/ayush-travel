import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { fleet, services } from '../../data/fleet'
import { routes } from '../../data/routes'
import ServiceIcon from '../ui/ServiceIcon'

/** Desktop dropdown under "Bus Services": fleet, services and popular routes. */
export default function MegaMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mega-menu"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full hidden pt-3 lg:block"
        >
          <div className="grid grid-cols-[1.1fr_1.2fr_0.9fr] gap-8 rounded-[2rem] bg-white p-8 text-emerald shadow-[var(--shadow-lift)]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">Our fleet</p>
              <ul className="mt-4 grid gap-1">
                {fleet.map((v) => (
                  <li key={v.id}>
                    <Link to={`/fleet/${v.id}`} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-ivory">
                      <img src={v.image.replace('.webp', '-sm.webp')} alt="" width="56" height="42" className="h-10 w-14 rounded-lg object-cover" />
                      <span>
                        <span className="block text-sm font-semibold">{v.name}</span>
                        <span className="block text-xs text-emerald/60">{v.seats}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">Services</p>
              <ul className="mt-4 grid grid-cols-2 gap-1">
                {services.map((s) => (
                  <li key={s.id}>
                    <Link to={`/services/${s.id}`} className="flex items-center gap-2.5 rounded-xl p-2.5 text-sm font-medium transition hover:bg-ivory">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ivory text-emerald"><ServiceIcon name={s.icon} className="size-4" /></span>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-emerald p-5 text-white">
              <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">Popular routes</p>
              <ul className="mt-3 space-y-1 text-sm">
                {routes.filter((r) => r.page).slice(0, 6).map((r) => (
                  <li key={r.id}>
                    <Link to={`/routes/${r.id}`} className="flex justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-white/10">
                      Pune → {r.to} <span className="text-white/50">{r.km} km</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/routes-fares" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lime hover:underline">
                Routes & fare chart <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
