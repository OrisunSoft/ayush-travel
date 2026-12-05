import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, X } from 'lucide-react'
import EnquiryForm from './EnquiryForm'
import { WhatsAppIcon } from './ui/BrandIcons'
import { site, whatsappLink } from '../data/site'

const QuickEnquiryContext = createContext(() => {})

/** Returns `open(defaults?)`, which shows the Plan Your Trip pop-up. */
export function useQuickEnquiry() {
  return useContext(QuickEnquiryContext)
}

export function QuickEnquiryProvider({ children }) {
  const [state, setState] = useState({ open: false, defaults: {} })
  const panel = useRef(null)
  const opener = useRef(null)

  const open = useCallback((defaults = {}) => {
    opener.current = document.activeElement
    setState({ open: true, defaults })
  }, [])
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  // Lock page scroll, close on Escape, keep Tab inside the dialog, restore focus on close.
  useEffect(() => {
    if (!state.open) return
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => panel.current?.querySelector('input, select, textarea')?.focus(), 350)
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll('a[href], button, input, select, textarea')].filter((el) => !el.disabled && el.offsetParent !== null)
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      opener.current?.focus?.()
    }
  }, [state.open, close])

  return (
    <QuickEnquiryContext.Provider value={open}>
      {children}
      <AnimatePresence>
        {state.open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-emerald/70 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-enquiry-title"
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex max-h-[94dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[1.75rem] bg-ivory shadow-[var(--shadow-lift)] sm:max-h-[min(90dvh,720px)] sm:rounded-[1.75rem]"
            >
              {/* Drag-handle look on phones (bottom sheet) */}
              <span aria-hidden className="absolute top-2 left-1/2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-white/40 sm:hidden" />
              <div className="bg-emerald-rich relative isolate flex shrink-0 items-center gap-3 px-5 pt-5 pb-4 text-white sm:px-8 sm:pt-6">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-amber uppercase">Quick enquiry</p>
                  <h2 id="quick-enquiry-title" className="mt-0.5 text-xl font-semibold sm:text-2xl">
                    Plan your <span className="text-gradient-light italic">trip</span>
                  </h2>
                  <p className="mt-0.5 hidden text-sm text-white/70 sm:block">We’ll reply with availability and a quote.</p>
                </div>
                <a href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-emerald">
                  <Phone className="size-4" aria-hidden />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-emerald">
                  <WhatsAppIcon className="size-4" />
                </a>
                <button type="button" onClick={close} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full bg-lime text-emerald transition hover:bg-white">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 sm:px-8 sm:pt-6">
                <EnquiryForm quick defaults={state.defaults} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </QuickEnquiryContext.Provider>
  )
}
