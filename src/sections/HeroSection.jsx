import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDownRight, Download, MapPin, Send } from 'lucide-react'
import { profile } from '../data/profile'

export function HeroSection({ reduced }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 56])
  const copyY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [0, 26])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24"
    >
      {/* Background architectural grid + atmospheric cyan spotlight */}
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_35%,transparent_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[580px] w-[580px] rounded-full bg-[#38e1ff]/[0.09] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12%] h-[420px] w-[420px] rounded-full bg-[#6ea8fe]/[0.08] blur-[130px]"
      />

      <div className="relative mx-auto w-full max-w-[1360px] px-6 md:px-10">
        {/* Top meta bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#f4f1ea]/10 pb-5 md:mb-14"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#38e1ff]/25 bg-[#38e1ff]/[0.07] px-3.5 py-1.5 text-[12px] text-[#dff6fb]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38e1ff] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38e1ff]" />
            </span>
            <span>{profile.availability}</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9aa2b1]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#38e1ff]" />
              {profile.location}
            </span>
            <span className="hidden text-[#f4f1ea]/20 sm:inline">/</span>
            <span className="hidden sm:inline">B.Tech CSE &rsquo;27</span>
          </div>
        </motion.div>

        {/* Main asymmetric hero composition */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial headline */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mb-5 font-mono text-[12px] uppercase tracking-[0.26em] text-[#38e1ff]"
            >
              {profile.role}
            </motion.p>

            <h1 className="text-[clamp(3.1rem,7.2vw,6.2rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[#f4f1ea]">
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Mohd Abid
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 block font-serif italic font-normal text-editorial-gradient"
              >
                Hussain.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-xl text-[17px] leading-[1.65] text-[#b4bbc8] md:text-[18.5px]"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('work')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-6 py-3 text-sm font-semibold text-[#060709] transition-all hover:bg-[#38e1ff] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('resume')}
                className="inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/20 bg-[#f4f1ea]/[0.03] px-5 py-3 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 hover:text-[#dff6fb] cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#38e1ff]" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-[#9aa2b1] transition-colors hover:text-[#f4f1ea] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Let&rsquo;s Connect</span>
              </button>
            </motion.div>

            {/* Three capability tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-12 grid max-w-2xl grid-cols-1 gap-4 border-t border-[#f4f1ea]/10 pt-6 sm:grid-cols-3"
            >
              {profile.pillars.map((pillar) => (
                <div key={pillar.index}>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38e1ff]">
                    {pillar.index}
                  </span>
                  <p className="mt-1 text-[13.5px] font-medium text-[#e9e6df]">{pillar.shortTitle}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right seamless monochrome halftone portrait matching reference editorial style */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[460px] items-end justify-center lg:col-span-5 lg:max-w-none"
          >
            {/* Subtle atmospheric backlight behind head & shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[38%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38e1ff]/[0.09] blur-[100px]"
            />

            <img
              src={profile.heroPortrait}
              alt={profile.portraitAlt}
              className="relative z-10 w-full max-w-[470px] select-none object-contain [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
