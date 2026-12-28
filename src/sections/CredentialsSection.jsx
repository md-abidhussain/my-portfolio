import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { CERTIFICATE_CATEGORIES, certificates } from '../data/certificates'
import { competitiveMilestones, participationEvents } from '../data/hackathons'

export function CredentialsSection({ onOpenCertificate }) {
  const [certTab, setCertTab] = useState('nxtwave')
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const visibleCerts =
    certTab === 'all'
      ? certificates
      : certificates.filter((c) => c.category === certTab)

  const updateScrollState = () => {
    const el = trackRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  // Reset carousel to start when category changes
  useEffect(() => {
    const el = trackRef.current
    if (el) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
    }
    const timer = setTimeout(updateScrollState, 120)
    return () => clearTimeout(timer)
  }, [certTab, visibleCerts.length])

  useEffect(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
    return () => window.removeEventListener('resize', updateScrollState)
  }, [])

  const scrollTrack = (direction) => {
    const el = trackRef.current
    if (!el) return
    const step = Math.max(el.clientWidth * 0.78, 300)
    el.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section id="credentials" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* CATEGORIZED CERTIFICATE CAROUSEL */}
        <div id="certifications">
          <SectionHeader
            index="06"
            eyebrow="Certificate & Achievement Gallery"
            titleLead="Verified credentials &"
            titleAccent="continuous learning."
            description="Browse by category using the carousel controls. Click any certificate for a fullscreen preview."
          />

          {/* Top bar: Category tabs + Left/Right carousel arrows */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Certificate categories"
              className="flex flex-wrap gap-2"
            >
              {CERTIFICATE_CATEGORIES.map((cat) => {
                const active = certTab === cat.id
                const count =
                  cat.id === 'all'
                    ? certificates.length
                    : certificates.filter((c) => c.category === cat.id).length
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setCertTab(cat.id)}
                    className={`relative isolate inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] transition-colors cursor-pointer ${
                      active ? 'font-semibold text-[#060709]' : 'text-[#9aa2b1] hover:text-[#f4f1ea]'
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cert-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 z-0 rounded-full bg-[#f4f1ea]"
                      />
                    ) : (
                      <span className="absolute inset-0 z-0 rounded-full border border-[#f4f1ea]/12 bg-[#0b0e14]" />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] ${
                        active ? 'text-[#060709]/65' : 'text-[#38e1ff]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Carousel Left / Right buttons */}
            <div className="flex items-center gap-2">
              <span className="mr-1 font-mono text-[11px] text-[#8d96a6]">
                {visibleCerts.length} items
              </span>
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                disabled={!canPrev}
                aria-label="Previous certificates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/16 bg-[#0b0e14] text-[#f4f1ea] transition-all hover:border-[#38e1ff]/60 hover:text-[#38e1ff] disabled:opacity-30 disabled:hover:border-[#f4f1ea]/16 disabled:hover:text-[#f4f1ea] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                disabled={!canNext}
                aria-label="Next certificates"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/16 bg-[#0b0e14] text-[#f4f1ea] transition-all hover:border-[#38e1ff]/60 hover:text-[#38e1ff] disabled:opacity-30 disabled:hover:border-[#f4f1ea]/16 disabled:hover:text-[#f4f1ea] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal single-row snap carousel */}
          <div className="relative">
            <div
              ref={trackRef}
              onScroll={updateScrollState}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:thin]"
            >
              {visibleCerts.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onOpenCertificate(cert)}
                  className="group flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#f4f1ea]/10 bg-[#0b0e14] text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38e1ff]/45 hover:shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:w-[290px] lg:w-[300px] cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10.5] w-full overflow-hidden border-b border-[#f4f1ea]/8 bg-[#0e121a]">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />

                    <span className="pointer-events-none absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#f4f1ea]/18 bg-[#060709]/82 text-[#f4f1ea] opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                    </span>

                    {cert.verifyUrl ? (
                      <span
                        title="Verification link available"
                        className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full border border-[#38e1ff]/40 bg-[#060709]/82 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#dff6fb] backdrop-blur"
                      >
                        <ShieldCheck className="h-2.5 w-2.5 text-[#38e1ff]" />
                        Verified
                      </span>
                    ) : null}
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <div>
                      <h3 className="line-clamp-2 text-[13.5px] font-medium leading-snug text-[#f4f1ea]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-[11.5px] text-[#8e97a7]">
                        {cert.organization}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#f4f1ea]/7 pt-2 font-mono text-[10px] text-[#7c8594]">
                      <span>{cert.year || '—'}</span>
                      <span className="uppercase tracking-[0.1em] text-[#6ea8fe]/90">
                        {cert.category}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* HACKATHONS & MILESTONES */}
        <div id="hackathons" className="mt-16 md:mt-20">
          <SectionHeader
            index="07"
            eyebrow="Hackathons & Milestones"
            titleLead="Competitive milestones &"
            titleAccent="sprint participation."
            description="Outcomes are stated accurately based on verified records — separating qualified milestones from participation."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Competitive Achievements */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38e1ff]">
                <Trophy className="h-4 w-4" />
                <span>Verified Competitive Milestones</span>
              </div>

              <div className="space-y-4">
                {competitiveMilestones.map((item, i) => (
                  <Reveal key={item.id} delay={i * 0.06}>
                    <article className="rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-6 transition-colors hover:border-[#38e1ff]/35">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span className="inline-block rounded-full border border-[#38e1ff]/30 bg-[#38e1ff]/[0.08] px-3 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#dff6fb]">
                            {item.outcome}
                          </span>
                          <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#f4f1ea]">
                            {item.event}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#9aa2b1]">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                      </div>

                      <p className="mt-3 text-[14px] leading-relaxed text-[#a7afbe]">{item.detail}</p>

                      {item.project ? (
                        <p className="mt-3 font-mono text-[11px] text-[#6ea8fe]">
                          Related build: {item.project}
                        </p>
                      ) : null}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Participation */}
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                <Award className="h-4 w-4 text-[#6ea8fe]" />
                <span>Hackathon Participation</span>
              </div>

              <Reveal>
                <div className="divide-y divide-[#f4f1ea]/8 rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] px-6 py-2">
                  {participationEvents.map((ev) => (
                    <div key={ev.id} className="py-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[15.5px] font-medium text-[#f4f1ea]">{ev.event}</h3>
                        <span className="shrink-0 font-mono text-[10.5px] text-[#9aa2b1]">
                          {ev.date}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6ea8fe]">
                        {ev.role}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#9aa2b1]">{ev.note}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
