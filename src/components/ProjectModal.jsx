import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CheckCircle2, Github, Users, X } from 'lucide-react'

/**
 * Full editorial case-study modal for Selected Work projects.
 */
export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.article
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-6 w-full max-w-4xl overflow-hidden rounded-3xl border border-[#f4f1ea]/12 bg-[#0b0e14] shadow-[0_30px_120px_rgba(0,0,0,0.85)]"
          >
            {/* Top accent hairline */}
            <div
              className="h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, ${project.accent || '#38e1ff'}, transparent 75%)`,
              }}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-6 border-b border-[#f4f1ea]/10 p-6 md:p-10">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span style={{ color: project.accent || '#38e1ff' }}>Case {project.number}</span>
                  <span className="text-[#f4f1ea]/25">·</span>
                  <span className="text-[#9aa2b1]">{project.year}</span>
                  <span className="text-[#f4f1ea]/25">·</span>
                  <span className="rounded-full border border-[#f4f1ea]/12 px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-[#d5dae3]">
                    {project.devLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-3xl font-medium tracking-[-0.025em] text-[#f4f1ea] md:text-4xl"
                >
                  {project.name}
                </h3>
                <p className="mt-1.5 text-base text-[#9aa2b1]">{project.subtitle}</p>
                {project.context ? (
                  <p className="mt-2 font-mono text-[11px] text-[#6ea8fe]">{project.context}</p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f4f1ea]/14 bg-[#12161f] text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-8 p-6 md:p-10">
              {project.previewImage ? (
                <div className="overflow-hidden rounded-2xl border border-[#f4f1ea]/10 bg-[#080a0f]">
                  <img
                    src={project.previewImage}
                    alt={`${project.name} live interface preview`}
                    className="max-h-[420px] w-full object-cover object-top"
                  />
                </div>
              ) : null}

              {project.teamNote ? (
                <div className="flex items-start gap-3 rounded-2xl border border-[#6ea8fe]/25 bg-[#6ea8fe]/[0.06] p-4 text-sm text-[#dce8ff]">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#6ea8fe]" />
                  <span>{project.teamNote}</span>
                </div>
              ) : null}

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#f4f1ea]/8 bg-[#0f131b] p-5">
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                    Problem Statement
                  </h4>
                  <p className="text-[14.5px] leading-relaxed text-[#e5e2dc]">{project.problem}</p>
                </div>

                <div className="rounded-2xl border border-[#f4f1ea]/8 bg-[#0f131b] p-5">
                  <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                    What It Does
                  </h4>
                  <p className="text-[14.5px] leading-relaxed text-[#e5e2dc]">{project.solution}</p>
                </div>
              </div>

              {/* Contribution */}
              <div className="rounded-2xl border border-[#f4f1ea]/10 bg-[#0d1118] p-5">
                <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#38e1ff]">
                  My Actual Contribution
                </h4>
                <p className="text-[14.5px] leading-relaxed text-[#f4f1ea]/90">{project.contribution}</p>
              </div>

              {/* Architecture Flow */}
              <div>
                <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                  Architecture &amp; Workflow Pipeline
                </h4>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {project.architecture.map((node, i) => (
                    <div
                      key={node.stage}
                      className="relative flex flex-col justify-between rounded-2xl border border-[#f4f1ea]/10 bg-[#10151f] p-4"
                    >
                      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                        <span>{node.stage}</span>
                        <span style={{ color: project.accent || '#38e1ff' }}>0{i + 1}</span>
                      </div>
                      <p className="text-sm font-medium text-[#f4f1ea]">{node.label}</p>
                      <p className="mt-1 text-xs leading-snug text-[#9aa2b1]">{node.detail}</p>
                      {i < project.architecture.length - 1 ? (
                        <ArrowRight
                          className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-[#0b0e14] text-[#f4f1ea]/40 lg:block"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                  Key Features
                </h4>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-[#f4f1ea]/6 bg-[#0d1118]/70 px-3.5 py-2.5 text-[13.5px] leading-snug text-[#d7dae0]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: project.accent || '#38e1ff' }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div>
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#f4f1ea]/12 bg-[#f4f1ea]/[0.04] px-3 py-1 font-mono text-[11px] text-[#e5e2dc]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#f4f1ea]/10 pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-5 py-2.5 text-sm font-medium text-[#060709] transition-colors hover:bg-[#38e1ff]"
                  >
                    Live Application <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-[#f4f1ea]/12 px-4 py-2 text-xs text-[#9aa2b1]">
                    Repository / Notebook project (no public web deployment)
                  </span>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/18 px-5 py-2.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#38e1ff]"
                  >
                    <Github className="h-4 w-4" /> GitHub Repository
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
