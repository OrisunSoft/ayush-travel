import { motion } from 'framer-motion'
import Reveal from './Reveal'

const ease = [0.22, 1, 0.36, 1]

/** Eyebrow whose leading rule grows in when scrolled into view. */
export function Eyebrow({ children }) {
  return (
    <motion.span
      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-amber uppercase"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      <motion.span className="h-px origin-left bg-amber" variants={{ hidden: { width: 0 }, show: { width: 32, transition: { duration: 0.7, ease } } }} />
      <motion.span variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.2, ease } } }}>{children}</motion.span>
    </motion.span>
  )
}

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false, action }) {
  const center = align === 'center'
  return (
    <div className={`mb-10 flex flex-col gap-6 sm:mb-14 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <div className="overflow-hidden pb-1">
          <motion.h2
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            transition={{ duration: 0.9, ease }}
            className={`mt-4 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-emerald'}`}
          >
            {title}
          </motion.h2>
        </div>
        {text && (
          <Reveal delay={0.15} y={16}>
            <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-emerald/70'}`}>{text}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.2} className="shrink-0">{action}</Reveal>}
    </div>
  )
}
