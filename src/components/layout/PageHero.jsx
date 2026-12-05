import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { GlowBlobs } from '../ui/Decor'

/** Header band for inner pages: emerald background, optional photo, breadcrumb. */
export default function PageHero({ eyebrow, title, text, image, parent, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-emerald-rich pt-44 pb-16 text-white sm:pt-48 sm:pb-20 lg:pt-52 lg:pb-24">
      {image && (
        <div className="absolute inset-0 -z-20 overflow-hidden">
        <motion.img
          src={image}
          alt=""
          width="1200"
          height="800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="animate-kenburns size-full object-cover object-center"
        />
        </div>
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald/90 via-emerald/70 to-emerald/35" />
      <GlowBlobs />
      <div className="container-x">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-1.5 text-sm text-white/65"
        >
          <Link to="/" className="hover:text-lime">Home</Link>
          <ChevronRight className="size-4" aria-hidden />
          {parent && (
            <>
              <Link to={parent.to} className="hover:text-lime">{parent.label}</Link>
              <ChevronRight className="size-4" aria-hidden />
            </>
          )}
          <span aria-current="page" className="text-lime">{eyebrow}</span>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }} className="mt-8">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
