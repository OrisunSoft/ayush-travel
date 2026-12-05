import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

/** Two or three related place / route / package cards with a short description. */
export default function PlaceGuides({ items = [], title = 'Related places & trips', columns = 3 }) {
  if (!items.length) return null
  const cols = columns === 1 ? '' : columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
  return (
    <div>
      {title && <h3 className="sr-only">{title}</h3>}
      <ul className={`grid gap-4 ${cols}`}>
        {items.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="flex h-full flex-col rounded-[1.25rem] border border-emerald/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald hover:shadow-[var(--shadow-soft)]"
            >
              {item.kicker && (
                <p className="text-xs font-semibold tracking-[0.16em] text-amber uppercase">{item.kicker}</p>
              )}
              <p className="mt-2 font-display text-xl font-semibold text-emerald">{item.title}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-emerald/70">{item.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald">
                Read more <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
