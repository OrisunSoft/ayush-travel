import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion.create(Link)

const variants = {
  lime: 'sheen bg-lime text-emerald hover:bg-white shadow-[0_10px_30px_-10px_rgb(212_176_106/0.7)]',
  emerald: 'bg-emerald text-white hover:bg-emerald/90',
  ghost: 'glass text-white hover:bg-white/20',
  outline: 'border border-emerald/20 text-emerald hover:border-emerald hover:bg-emerald hover:text-white',
  amber: 'bg-amber text-emerald hover:bg-amber/85',
}

const sizes = {
  sm: 'px-4 py-2.5 text-sm min-h-11',
  md: 'px-6 py-3.5 text-[15px] min-h-12',
  lg: 'px-7 py-4 text-base min-h-14',
}

/**
 * One button for every call to action. Renders a router <Link> for `to`,
 * an <a> for `href` (external links open in a new tab) or a <button>.
 */
export default function Button({ to, href, variant = 'lime', size = 'md', className = '', children, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300 disabled:opacity-60 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

  if (to) {
    return (
      <MotionLink to={to} className={cls} {...motionProps} {...rest}>
        {children}
      </MotionLink>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <motion.a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
        {...rest}
      >
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button className={cls} {...motionProps} {...rest}>
      {children}
    </motion.button>
  )
}
