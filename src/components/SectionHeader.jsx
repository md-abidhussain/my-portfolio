import { motion } from 'motion/react'

/**
 * Editorial section header combining monospace index eyebrow,
 * paired sans + italic serif heading, and optional supporting description.
 */
export function SectionHeader({ index, eyebrow, titleLead, titleAccent, description, align = 'split' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={
        align === 'split'
          ? 'mb-14 grid gap-6 border-b border-[#f4f1ea]/10 pb-8 md:mb-16 md:grid-cols-12 md:items-end'
          : 'mb-14 border-b border-[#f4f1ea]/10 pb-8 md:mb-16'
      }
    >
      <div className={align === 'split' ? 'md:col-span-8' : ''}>
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9aa2b1]">
          <span className="text-[#38e1ff]">{index}</span>
          <span className="h-px w-8 bg-[#f4f1ea]/20" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] font-medium leading-[1.03] tracking-[-0.03em] text-[#f4f1ea]">
          {titleLead}{' '}
          {titleAccent ? (
            <span className="font-serif italic font-normal text-[#dff6fb]">{titleAccent}</span>
          ) : null}
        </h2>
      </div>
      {description ? (
        <p
          className={
            align === 'split'
              ? 'max-w-md text-[15px] leading-relaxed text-[#9aa2b1] md:col-span-4 md:justify-self-end md:text-right'
              : 'mt-4 max-w-2xl text-[15px] leading-relaxed text-[#9aa2b1]'
          }
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
