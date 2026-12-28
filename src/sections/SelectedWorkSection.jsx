import { ArrowRight, ArrowUpRight, Github, Layers, Users } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { TiltCard } from '../components/TiltCard'
import { featuredProjects } from '../data/projects'

export function SelectedWorkSection({ onSelectProject, reduced }) {
  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="02"
          eyebrow="Selected Work"
          titleLead="Systems built to solve"
          titleAccent="real problems."
          description="Six flagship builds spanning full-stack civic platforms, RAG pipelines, document intelligence, multi-agent workflows, and a college minor project."
        />

        {/* Compact, balanced 2-column grid of all 6 flagship projects with previews */}
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 2) * 0.06} className="h-full">
              <TiltCard
                accent={project.accent}
                disabled={reduced}
                maxTilt={2.2}
                className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#f4f1ea]/10 bg-[#0a0d13] transition-colors hover:border-[#f4f1ea]/22"
              >
                {/* Live Preview Image (or editorial 4-stage pipeline schematic when no web UI exists) */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.name}`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#f4f1ea]/8 bg-[#0e121a] text-left cursor-pointer"
                >
                  {project.previewImage ? (
                    <>
                      <img
                        src={project.previewImage}
                        alt={`${project.name} live interface preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060709]/65 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <div className="relative flex h-full w-full flex-col justify-between p-5 pt-12 md:px-6 md:pb-5 md:pt-12">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-22 blur-3xl"
                        style={{ backgroundColor: project.accent }}
                      />
                      <div className="relative flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                        <span>Architecture Pipeline</span>
                        <span style={{ color: project.accent }}>Python / AI</span>
                      </div>

                      <div className="relative grid grid-cols-2 gap-2.5">
                        {project.architecture.map((node, i) => (
                          <div
                            key={node.stage}
                            className="rounded-xl border border-[#f4f1ea]/10 bg-[#080a0f]/90 px-3 py-2.5"
                          >
                            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                              <span style={{ color: project.accent }}>{node.stage}</span>
                              <span className="text-[#f4f1ea]/25">0{i + 1}</span>
                            </div>
                            <p className="mt-1 truncate text-xs font-medium text-[#f4f1ea]">
                              {node.label}
                            </p>
                            <p className="truncate text-[10.5px] text-[#8d96a6]">{node.detail}</p>
                          </div>
                        ))}
                      </div>

                      <div className="relative flex items-center justify-between font-mono text-[10px] text-[#7d8696]">
                        <span>Repository / Notebook Pipeline</span>
                        <span className="inline-flex items-center gap-1 text-[#cfd5e0]">
                          Inspect <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Top floating badges */}
                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#f4f1ea]/16 bg-[#060709]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#f4f1ea] backdrop-blur">
                      {project.number} · {project.year}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#f4f1ea]/16 bg-[#060709]/80 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#dce2ec] backdrop-blur">
                      {project.devLabel === 'Collaborative Project' ? (
                        <Users className="h-2.5 w-2.5 text-[#6ea8fe]" />
                      ) : null}
                      {project.devLabel}
                    </span>
                  </div>
                </button>

                {/* Compact card body */}
                <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-xl font-medium tracking-[-0.025em] text-[#f4f1ea] md:text-[22px]">
                        {project.name}
                      </h3>
                      <span
                        className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em]"
                        style={{ color: project.accent }}
                      >
                        {project.category}
                      </span>
                    </div>
                    <p className="mt-1 text-[13.5px] text-[#9aa2b1]">{project.subtitle}</p>
                    <p className="mt-3 line-clamp-2 text-[13.5px] leading-relaxed text-[#c2c8d4]">
                      {project.solution}
                    </p>

                    {/* Compact stack row */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#d7dce5]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 5 ? (
                        <span className="rounded-full border border-[#f4f1ea]/8 px-2 py-0.5 font-mono text-[10px] text-[#8d96a6]">
                          +{project.techStack.length - 5}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Footer action row */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#f4f1ea]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f1ea] px-4 py-2 text-[12px] font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff] cursor-pointer"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-[#f4f1ea]/18 px-3.5 py-1.5 text-[12px] font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#dff6fb]"
                        >
                          Live <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="inline-flex items-center gap-1 rounded-full border border-[#f4f1ea]/12 px-3 py-1.5 text-[12px] text-[#9aa2b1] transition-colors hover:border-[#f4f1ea]/30 hover:text-[#f4f1ea]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                        </a>
                      ) : null}
                    </div>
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
