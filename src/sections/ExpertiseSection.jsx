import { useState } from 'react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { PROFICIENCY_LEVELS, skillGroups } from '../data/skills'

const LEVEL_STYLES = {
  'Core Knowledge': 'border-[#f4f1ea]/22 bg-[#f4f1ea]/[0.07] text-[#f4f1ea]',
  'Practical Project Experience': 'border-[#38e1ff]/35 bg-[#38e1ff]/[0.09] text-[#dff6fb]',
  'Currently Learning': 'border-[#6ea8fe]/30 bg-[#6ea8fe]/[0.08] text-[#dbe8ff]',
}

const LEVEL_DOT = {
  'Core Knowledge': 'bg-[#f4f1ea]',
  'Practical Project Experience': 'bg-[#38e1ff]',
  'Currently Learning': 'bg-[#6ea8fe]',
}

export function ExpertiseSection() {
  const [activeLevel, setActiveLevel] = useState('All')

  return (
    <section id="expertise" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="05"
          eyebrow="Technical Expertise"
          titleLead="Honest proficiency,"
          titleAccent="zero guesswork."
          description="No arbitrary percentage bars — every skill is grouped by how I actually use it today."
        />

        {/* Interactive Legend / Filter */}
        <Reveal className="mb-10 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveLevel('All')}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              activeLevel === 'All'
                ? 'border-[#f4f1ea] bg-[#f4f1ea] text-[#060709]'
                : 'border-[#f4f1ea]/12 text-[#9aa2b1] hover:text-[#f4f1ea]'
            }`}
          >
            All Tiers
          </button>

          {PROFICIENCY_LEVELS.map((level) => {
            const active = activeLevel === level
            return (
              <button
                key={level}
                type="button"
                onClick={() => setActiveLevel(active ? 'All' : level)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs transition-all cursor-pointer ${
                  active
                    ? LEVEL_STYLES[level]
                    : 'border-[#f4f1ea]/12 bg-[#0b0e14] text-[#9aa2b1] hover:border-[#f4f1ea]/24 hover:text-[#f4f1ea]'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOT[level]}`} />
                <span>{level}</span>
              </button>
            )
          })}
        </Reveal>

        {/* Capability Grid */}
        <div className="grid gap-5 lg:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const visibleItems =
              activeLevel === 'All'
                ? group.items
                : group.items.filter((item) => item.level === activeLevel)

            return (
              <Reveal
                key={group.id}
                delay={idx * 0.05}
                className={idx === skillGroups.length - 1 ? 'lg:col-span-2' : ''}
              >
                <div className="h-full rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-6 md:p-8">
                  <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#f4f1ea]/8 pb-4">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#38e1ff]">
                        {group.index}
                      </span>
                      <h3 className="mt-1 text-xl font-medium tracking-[-0.02em] text-[#f4f1ea]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="hidden max-w-xs text-right text-xs text-[#9aa2b1] sm:block">
                      {group.description}
                    </p>
                  </div>

                  {visibleItems.length ? (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {visibleItems.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-start justify-between gap-3 rounded-2xl border border-[#f4f1ea]/8 bg-[#080a0f] px-4 py-3"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${LEVEL_DOT[item.level]}`}
                              aria-hidden="true"
                            />
                            <span className="text-[13.5px] leading-snug text-[#e6e3dc]">{item.name}</span>
                          </div>
                          <span className="mt-0.5 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#8690a0]">
                            {item.level === 'Practical Project Experience'
                              ? 'Practical'
                              : item.level === 'Core Knowledge'
                                ? 'Core'
                                : 'Learning'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#7c8594]">
                      No items in this capability match the selected proficiency tier.
                    </p>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
