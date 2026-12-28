import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function ResumeSection() {
  return (
    <section id="resume" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="08"
          eyebrow="Resume"
          titleLead="Two tailored tracks,"
          titleAccent="original PDFs."
          description="Choose the version best aligned to your role — served directly from my supplied resume PDFs."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {profile.resumes.map((resume, idx) => (
            <Reveal key={resume.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col justify-between rounded-[28px] border border-[#f4f1ea]/12 bg-gradient-to-br from-[#0e121a] to-[#080a0f] p-7 transition-colors hover:border-[#38e1ff]/45 md:p-9">
                <div>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38e1ff]/30 bg-[#38e1ff]/[0.08] text-[#38e1ff]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.04] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#dff6fb]">
                      {resume.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-[#f4f1ea]">
                    {resume.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#9aa2b1]">
                    {resume.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {resume.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#cfd5e0]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#f4f1ea]/10 pt-6">
                  <a
                    href={resume.url}
                    download={resume.filename}
                    className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-5 py-2.5 text-sm font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download PDF</span>
                  </a>

                  <a
                    href={resume.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/18 px-4 py-2.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#dff6fb]"
                  >
                    <span>Open in Tab</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
