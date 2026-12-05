import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Snowflake, Users, Wind } from 'lucide-react'
import Button from '../ui/Button'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { CountUp, GlowBlobs, Marquee } from '../ui/Decor'
import { fleet } from '../../data/fleet'
import { fareRules, faresUpdatedOn, minKmPerDay, rateChart } from '../../data/routes'
import { whatsappLink } from '../../data/site'
import { Eyebrow } from '../ui/SectionHeading'

const imageOf = Object.fromEntries(fleet.map((v) => [v.id, v.image]))

/** Rate to show for the selected mode, falling back to the only rate a vehicle has. */
function pick(row, mode) {
  if (row.range) return { value: row.range[0], to: row.range[1], tag: 'Outstation' }
  if (row[mode]) return { value: row[mode], tag: mode === 'ac' ? 'AC' : 'Non-AC' }
  const other = mode === 'ac' ? 'nonAc' : 'ac'
  return { value: row[other], tag: other === 'ac' ? 'AC only' : 'Non-AC only', fallback: true }
}

export default function RateChartSection() {
  const [mode, setMode] = useState('ac')
  // All counters start together when the section first scrolls into view.
  const sectionRef = useRef(null)
  const seen = useInView(sectionRef, { once: true, amount: 0.15 })

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-emerald-rich pt-16 pb-14 text-white sm:pt-20 lg:pt-28 lg:pb-20" id="rates">
      <GlowBlobs />

      <div className="container-x">
        <div className="mb-10 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <Eyebrow>Rate chart</Eyebrow>
            <h2 className="mt-4 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              Clear per-km rates, <span className="text-gradient-light italic">no surprises</span>
            </h2>
            <p className="mt-4 text-white/70 sm:text-lg">
              Outstation tariff for every vehicle · minimum {minKmPerDay} km per day · updated {faresUpdatedOn}.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div role="radiogroup" aria-label="Show rates for" className="glass inline-flex rounded-full p-1.5">
              {[
                ['ac', 'AC', Snowflake],
                ['nonAc', 'Non-AC', Wind],
              ].map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={mode === key}
                  onClick={() => setMode(key)}
                  className={`relative flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors ${mode === key ? 'text-emerald' : 'text-white/80 hover:text-white'}`}
                >
                  {mode === key && <motion.span layoutId="rate-mode" className="absolute inset-0 rounded-full bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <Icon className="relative size-4" aria-hidden />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <RevealGroup className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-3" stagger={0.06}>
          {rateChart.map((row) => {
            const r = pick(row, mode)
            return (
              <RevealItem key={row.slug} className="h-auto w-[78%] shrink-0 snap-start sm:h-full sm:w-auto">
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm transition-colors duration-500 hover:border-amber/60 hover:bg-white/[0.1]"
                >
                  {/* Shine sweep on hover */}
                  <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

                  <div className="relative overflow-hidden rounded-2xl bg-white">
                    <img src={imageOf[row.vehicleId].replace('.webp', '-sm.webp')} alt="" width="600" height="450" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${r.fallback ? 'bg-amber text-emerald' : 'bg-emerald/85 text-lime'}`}>{r.tag}</span>
                  </div>

                  <Link to={`/rent/${row.slug}`} className="mt-4 font-display text-lg leading-tight font-semibold hover:text-lime">
                    {row.label}
                  </Link>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
                    <Users className="size-3.5" aria-hidden /> {row.seats}
                  </p>

                  <p className="mt-4 flex items-baseline gap-1 text-lime" aria-live="polite">
                    <span className="text-lg font-semibold">₹</span>
                    <CountUp value={r.value} start={seen} className="font-display text-4xl font-semibold tabular-nums" />
                    {r.to && (
                      <>
                        <span className="text-2xl font-semibold">–</span>
                        <CountUp value={r.to} start={seen} className="font-display text-4xl font-semibold tabular-nums" />
                      </>
                    )}
                    <span className="ml-0.5 text-sm text-white/70">/km</span>
                  </p>

                  <dl className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-white/55">Min {minKmPerDay} km/day</dt>
                      <dd className="font-semibold">₹{(r.value * minKmPerDay).toLocaleString('en-IN')}{r.to ? '+' : ''}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto pt-4">
                  <a
                    href={whatsappLink(`Hello Ayush Travels, I want to book a ${row.label} (${r.tag}, ₹${r.value}${r.to ? `–${r.to}` : ''}/km). Date: ___ , From: ___ , To: ___`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/10 text-sm font-semibold transition-colors group-hover:bg-lime group-hover:text-emerald"
                    aria-label={`Book ${row.label} on WhatsApp`}
                  >
                    <WhatsAppIcon className="size-4" /> Book now
                  </a>
                  </div>
                </motion.article>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>

      <p className="container-x mt-2 text-xs text-white/50 sm:hidden">Swipe to see all vehicles →</p>

      <div className="mt-10">
        <div className="border-y border-white/10 py-4 text-sm text-white/75">
          <Marquee items={fareRules} render={(f) => (<><span className="font-semibold text-lime">{f.title}:</span> {f.text}</>)} />
        </div>
      </div>

      <div className="container-x mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-xl text-xs text-white/55">
          Toll, parking, state tax, permits and GST are extra. Final fare is confirmed by Ayush Travels when you book — these are not live fares.
        </p>
        <Button to="/routes-fares" variant="lime">
          Full rate chart & routes <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Button>
      </div>
    </section>
  )
}
