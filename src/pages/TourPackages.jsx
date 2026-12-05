import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Info } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import { PackageCard } from '../components/ui/Cards'
import { CtaBand } from '../components/home/Sections'
import SiteRelated from '../components/detail/SiteRelated'
import { packages } from '../data/packages'
import usePageTitle from '../hooks/usePageTitle'

const types = ['All', ...new Set(packages.map((p) => p.type))]

export default function TourPackages() {
  usePageTitle('Tour Packages')
  const [type, setType] = useState('All')
  const list = type === 'All' ? packages : packages.filter((p) => p.type === type)

  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="Tour packages from Pune"
        text="Pilgrimages, weekend getaways, beach holidays and heritage trails — each one customised for your group, dates and vehicle."
        image="/images/destinations/goa.webp"
      />
      <section className="section bg-ivory">
        <div className="container-x">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="Filter packages" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {types.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={type === t}
                  onClick={() => setType(t)}
                  className={`relative min-h-11 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors ${type === t ? 'text-emerald' : 'bg-white text-emerald/70 hover:text-emerald'}`}
                >
                  {type === t && <motion.span layoutId="pkg-filter" className="absolute inset-0 rounded-full bg-lime" />}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>
            <p className="flex max-w-md items-start gap-2 text-sm text-emerald/70">
              <Info className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
              Prices depend on group size, vehicle, season and stay. Send an enquiry for an exact quote.
            </p>
          </div>
          <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.div key={p.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
                  <PackageCard p={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
