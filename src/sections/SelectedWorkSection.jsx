import { ArrowUpRight, Github, Layers, Users } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { TiltCard } from '../components/TiltCard'
import { featuredProjects } from '../data/projects'

/**
 * Compact 3-column editorial project grid inspired by minimal showcase rhythm:
 * tight architectural workflow header, clear role/label eyebrow, concise title + 1-line summary,
 * and clean inline action links. Click any card for the full Case Study & Architecture modal.
 */
export function SelectedWorkSection({ onSelectProject, reduced }) {
  return (
    <section id="work" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="02"
          eyebrow="Selected Work"
          titleLead="Systems built to solve"
          titleAccent="real problems."
          description="Five flagship builds across full-stack civic platforms, RAG pipelines, document intelligence, and multi-agent workflows."
        />

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 0.05} className="h-full">
              <TiltCard
                accent={project.accent}
                disabled={reduced}
                maxTilt={2}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#f4f1ea]/10 bg-[#0a0d13] transition-colors hover:border-[#f4f1ea]/22"
              >
                {/* Compact dark architectural blueprint header */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.name}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#f4f1ea]/8 bg-[#0e121a] p-4 text-left cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-35"
                    style={{ backgroundColor: project.accent }}
                  />

                  {/* Mini 4-step workflow preview */}
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa2b1]">
                      <span style={{ color: project.accent }}>{project.number}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {project.architecture.map((node, i) => (
                        <div
                          key={node.stage}
                          className="rounded-lg border border-[#f4f1ea]/9 bg-[#07090e]/90 px-2.5 py-2 transition-colors group-hover:border-[#f4f1ea]/16"
                        >
                          <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.14em]">
                            <span style={{ color: project.accent }}>{node.stage}</span>
                            <span className="text-[#f4f1ea]/25">0{i + 1}</span>
                          </div>
                          <p className="mt-0.5 truncate text-[11px] font-medium text-[#f4f1ea]">
                            {node.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#f4f1ea]/12 bg-[#060709]/80 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#d5dae3]">
                        {project.devLabel === 'Collaborative Project' ? (
                          <Users className="h-2.5 w-2.5 text-[#6ea8fe]" />
                        ) : null}
                        {project.devLabel}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#8d96a6]">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </button>

                {/* Minimal editorial card text matching reference scale */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-[26px] font-normal leading-[1.12] tracking-[-0.01em] text-[#f4f1ea]">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#9aa2b1]">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Clean inline action links with highlighted Live pill */}
                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#f4f1ea]/8 pt-3.5 text-[12px]">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group/live inline-flex items-center gap-1.5 rounded-full border border-[#38e1ff]/50 bg-[#38e1ff]/[0.12] px-3 py-1 font-medium text-[#dff6fb] transition-all hover:bg-[#38e1ff] hover:text-[#060709]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#38e1ff] transition-colors group-hover/live:bg-[#060709]" />
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 font-medium text-[#f4f1ea] transition-colors hover:text-[#38e1ff] cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#6ea8fe]" />
                      <span>Case Study</span>
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[#9aa2b1] transition-colors hover:text-[#f4f1ea]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
