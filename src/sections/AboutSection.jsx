import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function AboutSection({ reduced }) {
  const scrollToResume = () => {
    const el = document.getElementById('resume')
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="01"
          eyebrow="About"
          titleLead={profile.about.headlineLead}
          titleAccent={profile.about.headlineAccent}
          description="Undergraduate engineering discipline paired with hands-on product building across AI and the web."
        />

        {/* Narrative + Portrait card */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-[26px] border border-[#f4f1ea]/10 bg-[#0b0e14] p-3">
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[18px] bg-[#dfe5ee]">
                <img
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top [filter:saturate(0.75)_contrast(1.05)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/80 via-transparent to-transparent"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 px-2 pb-2">
                {profile.about.facts.map((fact) => (
                  <div key={fact.label} className="border-t border-[#f4f1ea]/10 pt-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa2b1]">
                      {fact.label}
                    </span>
                    <p className="mt-0.5 text-[13px] font-medium text-[#f4f1ea]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={scrollToResume}
              className="mt-4 inline-flex w-full items-center justify-between rounded-2xl border border-[#f4f1ea]/12 bg-[#0b0e14] px-5 py-3.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/50 cursor-pointer"
            >
              <span>View &amp; Download Both Resumes</span>
              <ArrowUpRight className="h-4 w-4 text-[#38e1ff]" />
            </button>
          </Reveal>

          <div className="space-y-10 lg:col-span-8">
            <Reveal delay={0.08} className="space-y-5">
              {profile.about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'text-[19px] leading-[1.6] text-[#f4f1ea] md:text-[21px]'
                      : 'text-[15.5px] leading-[1.78] text-[#a7afbe]'
                  }
                >
                  {text}
                </p>
              ))}
            </Reveal>

            {/* Education Timeline */}
            <Reveal delay={0.14} className="rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14]/85 p-6 md:p-8">
              <div className="mb-6 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38e1ff]">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Learning Journey</span>
              </div>

              <div className="divide-y divide-[#f4f1ea]/8">
                {profile.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="grid gap-2 py-5 first:pt-0 last:pb-0 md:grid-cols-12 md:items-baseline"
                  >
                    <div className="md:col-span-3">
                      <span className="font-mono text-[11px] text-[#9aa2b1]">{edu.duration}</span>
                    </div>
                    <div className="md:col-span-9">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-medium text-[#f4f1ea]">{edu.institution}</h3>
                        <span className="font-mono text-[11px] text-[#6ea8fe]">{edu.detail}</span>
                      </div>
                      <p className="mt-0.5 text-sm text-[#c7cdd8]">{edu.degree}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#8d96a6]">{edu.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Three Positioning Pillars */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {profile.pillars.map((pillar, i) => (
            <Reveal key={pillar.index} delay={i * 0.08}>
              <div className="group h-full rounded-3xl border border-[#f4f1ea]/10 bg-[#0a0d13] p-6 transition-colors hover:border-[#38e1ff]/35 md:p-7">
                <div className="mb-5 flex items-center justify-between font-mono text-[11px] text-[#9aa2b1]">
                  <span className="text-[#38e1ff]">{pillar.index}</span>
                  <span className="h-px w-10 bg-[#f4f1ea]/15 transition-all group-hover:w-14 group-hover:bg-[#38e1ff]/50" />
                </div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f4f1ea]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#9aa2b1]">{pillar.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#cfd5e0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
