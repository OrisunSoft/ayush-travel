import { ArrowUpRight, Quote, Star } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal, { RevealGroup, RevealItem } from '../ui/Reveal'
import Carousel from '../ui/Carousel'
import Button from '../ui/Button'
import { GoogleIcon } from '../ui/BrandIcons'
import { GlowBlobs } from '../ui/Decor'
import { site } from '../../data/site'
import { googleRating, reviews } from '../../data/reviews'

function Stars({ value, size = 'size-4' }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`${size} ${i < value ? 'fill-amber text-amber' : 'text-emerald/20'}`}
          aria-hidden
        />
      ))}
    </span>
  )
}

function initials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

export default function GoogleReviews() {
  return (
    <section className="section relative isolate overflow-hidden bg-emerald-rich text-white" id="google-reviews">
      <GlowBlobs />
      <div className="container-x relative">
        <div className="mb-10 grid items-end gap-8 lg:mb-14 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            light
            eyebrow="Google reviews"
            title={
              <>
                Travellers rate us on <span className="text-gradient-light italic">Google</span>
              </>
            }
            text="Honest feedback from families, companies and pilgrims who booked buses, Urbanias and tempo travellers with Ayush Travels in Pune."
          />
          <Reveal className="flex items-center gap-5 rounded-[1.5rem] border border-white/15 bg-white/8 px-6 py-5 backdrop-blur-sm lg:mb-14">
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-emerald shadow-[var(--shadow-soft)]">
              <GoogleIcon className="size-7" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-lime uppercase">{googleRating.headline}</p>
              <p className="mt-1 flex items-center gap-2 font-display text-3xl font-semibold">
                {googleRating.score.toFixed(1)}
                <Stars value={googleRating.score} size="size-5" />
              </p>
              <p className="mt-1 text-sm text-white/70">Verified guest experiences</p>
            </div>
          </Reveal>
        </div>

        <Carousel label="Google guest reviews" dark autoplay interval={4500} itemClass="w-[88%] sm:w-[48%] lg:w-[32%]">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/12 bg-white/[0.07] p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-lime font-display text-sm font-semibold text-emerald">
                    {initials(r.name)}
                  </span>
                  <div>
                    <p className="font-semibold">{r.name}</p>
                    <p className="text-xs text-white/60">{r.place} · {r.date}</p>
                  </div>
                </div>
                <Quote className="size-6 shrink-0 text-lime/70" aria-hidden />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Stars value={r.rating} />
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-lime uppercase">{r.trip}</span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">“{r.text}”</p>
              <p className="mt-5 flex items-center gap-1.5 text-xs text-white/50">
                <GoogleIcon className="size-3.5" /> Guest review
              </p>
            </article>
          ))}
        </Carousel>

        <RevealGroup className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <RevealItem>
            <p className="max-w-xl text-sm text-white/70">
              Read more reviews, photos and our location on Google Business Profile — or leave a note after your next trip.
            </p>
          </RevealItem>
          <RevealItem>
            <Button href={site.googleBusinessUrl} size="md">
              See us on Google <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
