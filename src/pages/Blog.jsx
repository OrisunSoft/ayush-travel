import { Link, useParams } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import { CtaBand } from '../components/home/Sections'
import Img from '../components/ui/Img'
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import { Eyebrow } from '../components/ui/SectionHeading'
import SiteRelated from '../components/detail/SiteRelated'
import { posts, postsBySlug, formatPostDate } from '../data/blog'
import { site } from '../data/site'
import usePageTitle from '../hooks/usePageTitle'
import NotFound from './NotFound'

export default function Blog() {
  usePageTitle('Travel blog')
  const featured = posts[0]
  const rest = posts.slice(1)

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Notes from the road, <span className="text-gradient-light italic">written for Pune travellers</span></>}
        text="Practical guides from Ayush Travels — hill weekends, yatras, vehicle choice and group trips, without filler."
        image="/images/destinations/mahabaleshwar.webp"
      />

      <section className="section bg-ivory">
        <div className="container-x">
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-2"
            >
              <div className="overflow-hidden">
                <Img src={featured.image} alt="" className="h-full min-h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="text-xs font-semibold tracking-[0.2em] text-amber uppercase">{featured.category}</p>
                <h2 className="mt-4 font-display text-3xl font-semibold text-emerald sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 text-emerald/70">{featured.excerpt}</p>
                <p className="mt-5 flex flex-wrap items-center gap-4 text-sm text-emerald/55">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> {formatPostDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {featured.readMins} min read</span>
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald">
                  Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <RevealItem key={post.slug}>
                <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <Link to={`/blog/${post.slug}`} className="block overflow-hidden">
                    <Img src={post.image} alt="" className="aspect-[3/2] w-full object-cover transition-transform duration-700 hover:scale-105" />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">{post.category}</p>
                    <h3 className="mt-3 font-display text-xl font-semibold">
                      <Link to={`/blog/${post.slug}`} className="hover:underline hover:decoration-amber hover:underline-offset-4">{post.title}</Link>
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-emerald/70">{post.excerpt}</p>
                    <p className="mt-4 text-xs text-emerald/50">{formatPostDate(post.date)} · {post.readMins} min</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <SiteRelated />
      <CtaBand />
    </>
  )
}

export function BlogPost() {
  const post = postsBySlug[useParams().slug]
  usePageTitle(post?.title || 'Blog')
  if (!post) return <NotFound />
  const related = post.related.map((slug) => postsBySlug[slug]).filter(Boolean)

  return (
    <>
      <PageHero
        parent={{ to: '/blog', label: 'Blog' }}
        eyebrow={post.category}
        title={post.title}
        text={post.excerpt}
        image={`${post.image}${/\.\w+$/.test(post.image) ? '' : '.webp'}`}
      >
        <p className="flex flex-wrap items-center gap-4 text-sm text-white/75">
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> {formatPostDate(post.date)}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {post.readMins} min read</span>
          <span>{site.name}, {site.area}</span>
        </p>
      </PageHero>

      <article className="section bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="mx-auto max-w-3xl space-y-10">
            {post.body.map((block) => (
              <section key={block.heading}>
                <h2 className="font-display text-2xl font-semibold text-emerald sm:text-3xl">{block.heading}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed text-emerald/80">
                  {block.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
            <div className="rounded-[1.5rem] bg-white p-6 sm:p-8">
              <Eyebrow>Plan this trip</Eyebrow>
              <h2 className="mt-3 font-display text-2xl font-semibold">Need a vehicle and driver from Pune?</h2>
              <p className="mt-3 text-emerald/70">Share your dates and group size — we will suggest the right coach and a clear quote.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/enquiry">Send enquiry</Button>
                {site.email && (
                  <Button href={`mailto:${site.email}?subject=${encodeURIComponent(post.title)}`} variant="outline">
                    Email us
                  </Button>
                )}
              </div>
            </div>
          </div>
          <aside className="space-y-6 lg:pt-2">
            <div className="rounded-[1.5rem] bg-white p-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-amber uppercase">More from the blog</p>
              <ul className="mt-4 space-y-4">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/blog/${item.slug}`} className="group block">
                      <p className="text-xs text-amber">{item.category}</p>
                      <p className="mt-1 font-semibold text-emerald group-hover:underline">{item.title}</p>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/blog" className="text-sm font-semibold text-emerald/70 hover:text-emerald">All articles →</Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </article>
      <SiteRelated />
      <CtaBand />
    </>
  )
}
