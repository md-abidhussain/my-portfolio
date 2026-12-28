import { useState } from 'react'
import { motion } from 'motion/react'
import { Briefcase, Calendar, FileBadge, MapPin, PlusCircle, Sparkles } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { internships, professionalExperience, societies } from '../data/experience'

const TABS = [
  { id: 'internships', label: 'A. Internships', count: internships.length },
  { id: 'societies', label: 'B. Societies & Volunteering', count: societies.length },
  { id: 'professional', label: 'C. Professional Experience', count: professionalExperience.length },
]

export function ExperienceSection({ onOpenCertificate }) {
  const [activeTab, setActiveTab] = useState('internships')

  const renderRoleCard = (item) => (
    <Reveal key={item.id}>
      <article className="rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-6 transition-colors hover:border-[#38e1ff]/30 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-4">
            {/* Organization Monogram Logo */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#38e1ff]/30 bg-[#38e1ff]/[0.08] font-mono text-sm font-semibold text-[#dff6fb]">
              {item.orgShort}
            </div>
            <div>
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f4f1ea]">{item.role}</h3>
              <p className="mt-0.5 text-[15px] text-[#6ea8fe]">{item.org}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9aa2b1]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#38e1ff]" />
                  {item.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#9aa2b1]" />
                  {item.location}
                </span>
              </div>
            </div>
          </div>

          {item.certificateTitle ? (
            <button
              type="button"
              onClick={() =>
                onOpenCertificate({
                  title: item.certificateTitle,
                  issuer: item.org,
                  date: item.certificateDate,
                  image: item.certificateImage,
                  verifyUrl: item.certificateVerifyUrl,
                  note: 'Listed on verified resume. Drop the original internship certificate image into src/assets/certificates/ and link it in src/data/experience.js.',
                })
              }
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#f4f1ea]/16 bg-[#f4f1ea]/[0.04] px-4 py-2 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#dff6fb] cursor-pointer"
            >
              <FileBadge className="h-3.5 w-3.5 text-[#38e1ff]" />
              <span>Certificate Preview</span>
            </button>
          ) : null}
        </div>

        <p className="mt-6 max-w-3xl text-[14.5px] leading-relaxed text-[#c7cdd8]">{item.summary}</p>

        {item.highlights?.length ? (
          <ul className="mt-4 space-y-2 border-l border-[#f4f1ea]/12 pl-4">
            {item.highlights.map((bullet) => (
              <li key={bullet} className="text-[13.5px] leading-relaxed text-[#9aa2b1]">
                {bullet}
              </li>
            ))}
          </ul>
        ) : null}

        {item.technologies?.length ? (
          <div className="mt-6 flex flex-wrap gap-1.5">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#cfd5e0]"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : null}
      </article>
    </Reveal>
  )

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          titleLead="Internships, campus work &"
          titleAccent="future chapters."
          description="Transparently separated between verified internships, campus leadership, and post-graduation employment."
        />

        {/* Segmented tabs */}
        <div
          role="tablist"
          aria-label="Experience categories"
          className="mb-8 flex flex-wrap gap-2 border-b border-[#f4f1ea]/10 pb-5"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative isolate inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] transition-colors cursor-pointer ${
                  active ? 'text-[#060709] font-semibold' : 'text-[#9aa2b1] hover:text-[#f4f1ea]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="exp-tab-bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#f4f1ea]"
                  />
                ) : (
                  <span className="absolute inset-0 z-0 rounded-full border border-[#f4f1ea]/12 bg-[#0b0e14]" />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${active ? 'text-[#060709]/70' : 'text-[#38e1ff]'}`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Tab panels */}
        {activeTab === 'internships' ? (
          <div className="space-y-5">{internships.map(renderRoleCard)}</div>
        ) : null}

        {activeTab === 'societies' ? (
          societies.length ? (
            <div className="space-y-5">{societies.map(renderRoleCard)}</div>
          ) : (
            <Reveal>
              <div className="rounded-3xl border border-dashed border-[#f4f1ea]/16 bg-[#0b0e14]/70 p-10 text-center md:p-14">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#f4f1ea]/12 bg-[#12161f] text-[#6ea8fe]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-medium text-[#f4f1ea]">
                  College Societies &amp; Volunteering — Editable Slot
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#9aa2b1]">
                  No unverified club roles are displayed here. Once you share or add your verified society or
                  volunteering entries in <code className="font-mono text-xs text-[#38e1ff]">src/data/experience.js</code>,
                  they will render automatically using the same card layout.
                </p>
              </div>
            </Reveal>
          )
        ) : null}

        {activeTab === 'professional' ? (
          professionalExperience.length ? (
            <div className="space-y-5">{professionalExperience.map(renderRoleCard)}</div>
          ) : (
            <Reveal>
              <div className="rounded-3xl border border-dashed border-[#f4f1ea]/16 bg-[#0b0e14]/70 p-10 text-center md:p-14">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38e1ff]/25 bg-[#38e1ff]/[0.07] text-[#38e1ff]">
                  <Briefcase className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-medium text-[#f4f1ea]">
                  Open for First Full-Time Engineering Role (2027)
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#9aa2b1]">
                  This section intentionally stays honest as an editable empty state until a verified full-time role
                  is added. Add future entries directly inside{' '}
                  <code className="font-mono text-xs text-[#38e1ff]">src/data/experience.js</code>.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/12 px-4 py-1.5 font-mono text-[11px] text-[#9aa2b1]">
                  <PlusCircle className="h-3.5 w-3.5 text-[#38e1ff]" />
                  <span>Ready for future employment records</span>
                </div>
              </div>
            </Reveal>
          )
        ) : null}
      </div>
    </section>
  )
}
