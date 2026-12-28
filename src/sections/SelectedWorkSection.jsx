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
          description="Five flagship builds spanning full-stack civic platforms, RAG pipelines, document intelligence, and multi-agent workflows."
        />

        <div className="space-y-8 md:space-y-12">
          {featuredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0
            return (
              <Reveal key={project.id} delay={0.05}>
                <TiltCard
                  accent={project.accent}
                  disabled={reduced}
                  maxTilt={2.6}
                  className="overflow-hidden rounded-[30px] border border-[#f4f1ea]/10 bg-[#0a0d13] transition-colors hover:border-[#f4f1ea]/22"
                >
                  <div className="grid gap-0 lg:grid-cols-12">
                    {/* Story / Details column */}
                    <div
                      className={`flex flex-col justify-between p-7 md:p-10 lg:col-span-7 ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="mb-4 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                          <span style={{ color: project.accent }}>{project.number}</span>
                          <span className="text-[#f4f1ea]/20">/</span>
                          <span className="text-[#9aa2b1]">{project.category}</span>
                          <span className="text-[#f4f1ea]/20">/</span>
                          <span className="text-[#9aa2b1]">{project.year}</span>
                          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#c7cdd8]">
                            {project.devLabel === 'Collaborative Project' ? (
                              <Users className="h-3 w-3 text-[#6ea8fe]" />
                            ) : null}
                            {project.devLabel}
                          </span>
                        </div>

                        <h3 className="text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#f4f1ea]">
                          {project.name}
                        </h3>
                        <p className="mt-1.5 text-[15px] text-[#9aa2b1]">{project.subtitle}</p>

                        <p className="mt-5 text-[14.5px] leading-[1.7] text-[#c7cdd8]">
                          {project.solution}
                        </p>

                        {/* Honest contribution note */}
                        <div className="mt-5 border-l-2 pl-4" style={{ borderColor: project.accent }}>
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa2b1]">
                            {project.devLabel === 'Collaborative Project'
                              ? 'Team & My Contribution'
                              : 'My Contribution'}
                          </span>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-[#a9b1c0]">
                            {project.contribution}
                          </p>
                        </div>

                        {/* Tech chips */}
                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 7).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#f4f1ea]/10 bg-[#f4f1ea]/[0.03] px-2.5 py-1 font-mono text-[10.5px] text-[#d7dce5]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 7 ? (
                            <span className="rounded-full border border-[#f4f1ea]/8 px-2.5 py-1 font-mono text-[10.5px] text-[#9aa2b1]">
                              +{project.techStack.length - 7}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#f4f1ea]/8 pt-6">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-4.5 py-2.5 text-[13px] font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff] cursor-pointer"
                        >
                          <Layers className="h-3.5 w-3.5" />
                          <span>Case Study &amp; Architecture</span>
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/18 px-4 py-2.5 text-[13px] font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#dff6fb]"
                          >
                            Live App <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : null}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/12 px-4 py-2.5 text-[13px] font-medium text-[#9aa2b1] transition-colors hover:border-[#f4f1ea]/30 hover:text-[#f4f1ea]"
                          >
                            <Github className="h-3.5 w-3.5" /> Code
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {/* Visual Architecture Blueprint Panel */}
                    <div
                      className={`relative flex flex-col justify-between overflow-hidden border-t border-[#f4f1ea]/8 bg-[#0e121a] p-7 md:p-9 lg:col-span-5 lg:border-t-0 ${
                        isEven ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                      }`}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full opacity-20 blur-3xl"
                        style={{ backgroundColor: project.accent }}
                      />

                      <div className="relative mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                        <span>System Workflow</span>
                        <span style={{ color: project.accent }}>4 Stages</span>
                      </div>

                      <div className="relative space-y-2.5">
                        {project.architecture.map((node, i) => (
                          <div key={node.stage} className="group/node">
                            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#f4f1ea]/10 bg-[#080a0f]/90 px-4 py-3.5 transition-colors group-hover/node:border-[#f4f1ea]/22">
                              <div className="min-w-0">
                                <span
                                  className="font-mono text-[9.5px] uppercase tracking-[0.2em]"
                                  style={{ color: project.accent }}
                                >
                                  {node.stage}
                                </span>
                                <p className="truncate text-[14px] font-medium text-[#f4f1ea]">
                                  {node.label}
                                </p>
                                <p className="truncate text-[12px] text-[#8d96a6]">{node.detail}</p>
                              </div>
                              <span className="font-mono text-xs text-[#f4f1ea]/25">0{i + 1}</span>
                            </div>
                            {i < project.architecture.length - 1 ? (
                              <div className="ml-6 flex h-3 items-center" aria-hidden="true">
                                <div className="h-full w-px bg-[#f4f1ea]/14" />
                              </div>
                            ) : null}
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="relative mt-6 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9aa2b1] transition-colors hover:text-[#f4f1ea] cursor-pointer"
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
