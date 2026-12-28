import { useState } from 'react'
import { motion } from 'motion/react'
import { Award, Calendar, ExternalLink, Eye, FileBadge, ShieldCheck, Trophy } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { CERTIFICATE_CATEGORIES, certificates } from '../data/certificates'
import { competitiveMilestones, participationEvents } from '../data/hackathons'

export function CredentialsSection({ onOpenCertificate }) {
  const [certTab, setCertTab] = useState('nxtwave')

  const visibleCerts = certificates.filter((c) => c.category === certTab)

  return (
    <section id="credentials" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* CERTIFICATIONS */}
        <div id="certifications">
          <SectionHeader
            index="06"
            eyebrow="Certifications"
            titleLead="Credentials &"
            titleAccent="continuous learning."
            description="NxtWave certifications prioritized first. Click any card to inspect it in the fullscreen viewer."
          />

          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="Certificate categories"
            className="mb-8 flex flex-wrap gap-2"
          >
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const active = certTab === cat.id
              const count = certificates.filter((c) => c.category === cat.id).length
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setCertTab(cat.id)}
                  className={`relative isolate inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] transition-colors cursor-pointer ${
                    active ? 'font-semibold text-[#060709]' : 'text-[#9aa2b1] hover:text-[#f4f1ea]'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="cert-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#f4f1ea]"
                    />
                  ) : (
                    <span className="absolute inset-0 z-0 rounded-full border border-[#f4f1ea]/12 bg-[#0b0e14]" />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span className={`relative z-10 font-mono text-[10px] ${active ? 'text-[#060709]/65' : 'text-[#38e1ff]'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Certificates Grid */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert) => (
              <Reveal key={cert.id}>
                <button
                  type="button"
                  onClick={() => onOpenCertificate(cert)}
                  className={`group flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border text-left transition-all cursor-pointer ${
                    cert.placeholder
                      ? 'border-dashed border-[#f4f1ea]/16 bg-[#0a0d12]/60 hover:border-[#f4f1ea]/30'
                      : 'border-[#f4f1ea]/10 bg-[#0b0e14] hover:border-[#38e1ff]/45'
                  }`}
                >
                  {/* Visual Preview Area */}
                  <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#f4f1ea]/8 bg-[#0e121a]">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 px-6 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#f4f1ea]/10 bg-[#121722] text-[#38e1ff]">
                          <FileBadge className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8d96a6]">
                          {cert.status}
                        </span>
                      </div>
                    )}

                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f4f1ea]/16 bg-[#060709]/80 text-[#f4f1ea] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6ea8fe]">
                        {cert.issuer}
                      </p>
                      <h3 className="mt-1.5 text-[16px] font-medium leading-snug text-[#f4f1ea]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#f4f1ea]/8 pt-3 font-mono text-[10.5px] text-[#9aa2b1]">
                      <span>{cert.date || 'Date pending'}</span>
                      {cert.verifyUrl ? (
                        <span className="inline-flex items-center gap-1 text-[#38e1ff]">
                          <ShieldCheck className="h-3.5 w-3.5" /> Verify <ExternalLink className="h-3 w-3" />
                        </span>
                      ) : (
                        <span>Fullscreen view</span>
                      )}
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>

        {/* HACKATHONS & ACHIEVEMENTS */}
        <div id="hackathons" className="mt-28 md:mt-36">
          <SectionHeader
            index="07"
            eyebrow="Hackathons & Achievements"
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
