import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, Phone } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import { site, whatsappLink } from '../../data/site'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { QuickEnquiryProvider } from '../QuickEnquiry'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

/** Thin lime bar at the very top showing how far down the page you are. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-lime to-amber" />
}

function FloatingContact() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      {/* Call button — bottom-left, opposite WhatsApp. Same number as WhatsApp. */}
      <motion.a
        href={site.phoneHref}
        aria-label={`Call ${site.phoneDisplay}`}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.6, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
        className="fixed bottom-4 left-4 z-40 grid size-14 place-items-center rounded-full bg-amber text-white shadow-[var(--shadow-lift)] ring-2 ring-amber/40 sm:bottom-6 sm:left-6"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-amber/40 [animation-duration:2.4s]" />
        <Phone className="relative size-6" aria-hidden />
      </motion.a>

    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.8 }}
            whileHover={{ y: -3 }}
            className="grid size-11 place-items-center rounded-full border border-emerald/15 bg-white text-emerald shadow-[var(--shadow-soft)]"
          >
            <ArrowUp className="size-5" aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ayush Travels on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.4, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
        className="relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-lift)]"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2.4s]" />
        <WhatsAppIcon className="relative size-7" />
      </motion.a>
    </div>
    </>
  )
}

function PageFallback() {
  return <div className="min-h-[70vh] bg-ivory" aria-busy="true" />
}

export default function Layout() {
  const { pathname } = useLocation()
  // Point Google at the one main address of this page (https, no www).
  useEffect(() => {
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://ayushtravel.com${pathname}`)
  }, [pathname])
  return (
    <MotionConfig reducedMotion="user">
      <QuickEnquiryProvider>
      <ScrollToTop />
      <ScrollProgress />
      <a href="#main" className="sr-only z-[60] rounded-full bg-lime px-4 py-2 font-semibold text-emerald focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Suspense fallback={<PageFallback />}>
          <motion.div key={pathname} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      {pathname !== '/enquiry' && <FloatingContact />}
      </QuickEnquiryProvider>
    </MotionConfig>
  )
}
