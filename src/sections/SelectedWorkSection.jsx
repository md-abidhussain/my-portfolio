import { ArrowRight, ArrowUpRight, Github, Layers, Users } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { TiltCard } from '../components/TiltCard'
import { featuredProjects } from '../data/projects'

/**
 * First-commit alternating editorial showcase layout — tightened to compact card proportions
 * with highlighted Live pills and crisp 4-stage System Workflow panels.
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
          description="Five flagship builds spanning full-stack civic platforms, RAG pipelines, document intelligence, and multi-agent workflows."
        />

        <div className="space-y-5 md:space-y-6">
          {featuredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0
            return (
              <Reveal key={project.id} delay={0.04}>
                <TiltCard
                  accent={project.accent}
                  disabled={reduced}
                  maxTilt={2.2}
                  className="overflow-hidden rounded-3xl border border-[#f4f1ea]/10 bg-[#0a0d13] transition-colors hover:border-[#f4f1ea]/22"
                >
                  <div className="grid gap-0 lg:grid-cols-12">
                    {/* Story / Details column (compact) */}
                    <div
                      className={`flex flex-col justify-between p-5 md:p-7 lg:col-span-7 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em]">
                          <span style={{ color: project.accent }}>{project.number}</span>
                          <span className="text-[#f4f1ea]/20">/</span>
                          <span className="text-[#9aa2b1]">{project.category}</span>
                          <span className="text-[#f4f1ea]/20">/</span>
                          <span className="text-[#9aa2b1]">{project.year}</span>
                          <span className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-0.5 text-[9.5px] tracking-[0.1em] text-[#c7cdd8]">
                            {project.devLabel === 'Collaborative Project' ? (
                              <Users className="h-2.5 w-2.5 text-[#6ea8fe]" />
                            ) : null}
                            {project.devLabel}
                          </span>
                        </div>

                        <h3 className="text-[clamp(1.45rem,2.3vw,2rem)] font-medium leading-[1.1] tracking-[-0.025em] text-[#f4f1ea]">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-[13.5px] text-[#9aa2b1]">{project.subtitle}</p>

                        <p className="mt-3 line-clamp-2 text-[13.5px] leading-[1.6] text-[#c7cdd8]">
                          {project.solution}
                        </p>

                        {/* Honest contribution line */}
                        <div className="mt-3.5 border-l-2 pl-3.5" style={{ borderColor: project.accent }}>
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9aa2b1]">
                            {project.devLabel === 'Collaborative Project'
                              ? 'Team & My Contribution'
                              : 'My Contribution'}
                          </span>
                          <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-relaxed text-[#a9b1c0]">
                            {project.contribution}
                          </p>
                        </div>

                        {/* Compact tech chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-[#d7dce5]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 6 ? (
                            <span className="rounded-full border border-[#f4f1ea]/8 px-2 py-0.5 font-mono text-[10px] text-[#9aa2b1]">
                              +{project.techStack.length - 6}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#f4f1ea]/8 pt-4">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="group/live inline-flex items-center gap-1.5 rounded-full border border-[#38e1ff]/50 bg-[#38e1ff]/[0.12] px-4 py-2 text-[12px] font-medium text-[#dff6fb] transition-all hover:bg-[#38e1ff] hover:text-[#060709]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#38e1ff] transition-colors group-hover/live:bg-[#060709]" />
                            <span>Live App</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f1ea] px-4 py-2 text-[12px] font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff] cursor-pointer"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          <span>Case Study</span>
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/12 px-3.5 py-2 text-[12px] font-medium text-[#9aa2b1] transition-colors hover:border-[#f4f1ea]/30 hover:text-[#f4f1ea]"
                          >
                            <Github className="h-3.5 w-3.5" /> Code
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* Compact System Workflow panel (2×2 grid for crisp low height) */}
                    <div
                      className={`relative flex flex-col justify-between overflow-hidden border-t border-[#f4f1ea]/8 bg-[#0e121a] p-5 md:p-6 lg:col-span-5 lg:border-t-0 ${
                        isEven ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl"
                        style={{ backgroundColor: project.accent }}
                      />

                      <div className="relative mb-3.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                        <span>System Workflow</span>
                        <span style={{ color: project.accent }}>4 Stages</span>
                      </div>

                      <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {project.architecture.map((node, i) => (
                          <div
                            key={node.stage}
                            className="rounded-xl border border-[#f4f1ea]/10 bg-[#080a0f]/90 px-3.5 py-2.5 transition-colors hover:border-[#f4f1ea]/20"
                          >
                            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em]">
                              <span style={{ color: project.accent }}>{node.stage}</span>
                              <span className="text-[#f4f1ea]/25">0{i + 1}</span>
                            </div>
                            <p className="mt-1 truncate text-[13px] font-medium text-[#f4f1ea]">
                              {node.label}
                            </p>
                            <p className="truncate text-[11px] text-[#8d96a6]">{node.detail}</p>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="relative mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1] transition-colors hover:text-[#f4f1ea] cursor-pointer"
                      >
                        <span>Inspect full details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
