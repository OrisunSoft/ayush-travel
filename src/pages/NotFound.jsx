import { motion } from 'framer-motion'
import { ArrowLeft, Compass } from 'lucide-react'
import Button from '../components/ui/Button'
import { GlowBlobs } from '../components/ui/Decor'
import SiteRelated from '../components/detail/SiteRelated'
import { CtaBand } from '../components/home/Sections'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-emerald-rich pt-40 pb-16 text-white">
      <img src="/images/hero-poster.webp" alt="" width="848" height="478" className="animate-kenburns absolute inset-0 -z-20 size-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-emerald/70 to-emerald" />
      <GlowBlobs />
      <div className="container-x text-center">
        <motion.div initial={{ rotate: -40, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="mx-auto grid size-20 place-items-center rounded-full bg-lime text-emerald">
          <Compass className="size-10" aria-hidden />
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-8 font-display text-7xl font-semibold text-amber sm:text-8xl">404</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-4 text-3xl font-semibold sm:text-5xl">Looks like you took a wrong turn.</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-4 max-w-md text-white/75">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back on the road.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" size="lg">
            <ArrowLeft className="size-5" aria-hidden /> Back to home
          </Button>
          <Button to="/destinations" variant="ghost" size="lg">Explore destinations</Button>
        </motion.div>
      </div>
    </section>
    <SiteRelated />
    <CtaBand />
    </>
  )
}
