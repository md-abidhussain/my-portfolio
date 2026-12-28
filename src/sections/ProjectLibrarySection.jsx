import { useMemo, useState } from 'react'
import { ArrowUpRight, Github, Search, X } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import {
  DEVELOPMENT_LABELS,
  PROJECT_CATEGORIES,
  projectLibrary,
} from '../data/projects'

export function ProjectLibrarySection() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [devLabel, setDevLabel] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projectLibrary.filter((item) => {
      if (category !== 'All' && item.category !== category) return false
      if (devLabel !== 'All' && item.devLabel !== devLabel) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tech.some((t) => t.toLowerCase().includes(q)) ||
        item.category.toLowerCase().includes(q)
      )
    })
  }, [query, category, devLabel])

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setDevLabel('All')
  }

  return (
    <section id="library" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="04"
          eyebrow="Complete Project Library"
          titleLead="Every build, experiment &"
          titleAccent="learning milestone."
          description="Searchable archive across AI/ML, full-stack, frontend, workshops, no-code slots, and academic repositories."
        />

        {/* Controls */}
        <Reveal className="mb-8 rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-5 md:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa2b1]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, stack, or topic..."
                aria-label="Search projects"
                className="w-full rounded-full border border-[#f4f1ea]/12 bg-[#07090d] py-2.5 pl-11 pr-10 text-sm text-[#f4f1ea] placeholder:text-[#6b7280] focus:border-[#38e1ff]/60 focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9aa2b1] hover:text-[#f4f1ea] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            {/* Development Label select */}
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="dev-label-filter"
                className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1]"
              >
                Origin:
              </label>
              <select
                id="dev-label-filter"
                value={devLabel}
                onChange={(e) => setDevLabel(e.target.value)}
                className="rounded-full border border-[#f4f1ea]/14 bg-[#07090d] px-4 py-2 text-[13px] text-[#f4f1ea] focus:border-[#38e1ff]/60 focus:outline-none cursor-pointer"
              >
                <option value="All">All labels</option>
                {DEVELOPMENT_LABELS.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>

              <span className="font-mono text-[11px] text-[#9aa2b1]">
                {filtered.length} shown
              </span>
            </div>
          </div>

          {/* Category filter pills */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#f4f1ea]/8 pt-4">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-[12.5px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#38e1ff]/60 bg-[#38e1ff]/14 text-[#dff6fb]'
                      : 'border-[#f4f1ea]/10 bg-transparent text-[#9aa2b1] hover:border-[#f4f1ea]/24 hover:text-[#f4f1ea]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Project Grid */}
        {filtered.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className={`group flex h-full flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  item.placeholder
                    ? 'border-dashed border-[#f4f1ea]/16 bg-[#0a0d12]/60'
                    : 'border-[#f4f1ea]/10 bg-[#0b0e14] hover:border-[#38e1ff]/35'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9aa2b1]">
                    <span className="truncate">{item.category}</span>
                    <span className="shrink-0 text-[#6ea8fe]">{item.year}</span>
                  </div>

                  <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#f4f1ea]">
                    {item.name}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#9aa2b1]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Subtle transparent development label */}
                  <div className="mb-3 flex flex-wrap items-center gap-1.5">
                    {item.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[#f4f1ea]/[0.05] px-2 py-0.5 font-mono text-[10px] text-[#cfd5e0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#f4f1ea]/8 pt-3.5">
                    <span className="font-mono text-[10px] tracking-[0.06em] text-[#7d8696]">
                      {item.devLabel}
                    </span>

                    <div className="flex items-center gap-3">
                      {item.githubUrl ? (
                        <a
                          href={item.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.name} GitHub repository`}
                          className="text-[#9aa2b1] transition-colors hover:text-[#f4f1ea]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      ) : null}
                      {item.liveUrl ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#38e1ff]/45 bg-[#38e1ff]/[0.11] px-2.5 py-0.5 text-[11px] font-medium text-[#dff6fb] transition-all hover:bg-[#38e1ff] hover:text-[#060709]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#38e1ff]" />
                          Live <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-10 text-center">
            <p className="text-base text-[#f4f1ea]">No projects match those filters.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 rounded-full border border-[#38e1ff]/40 px-4 py-1.5 text-xs text-[#dff6fb] hover:bg-[#38e1ff]/10 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
