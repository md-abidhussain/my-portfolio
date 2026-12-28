import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react'
import { profile } from '../data/profile'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'library', label: 'Library' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ activeSection, manualReduce, toggleReduced }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const jumpTo = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: manualReduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8">
        <div
          className={`mx-auto flex max-w-[1360px] items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 md:px-6 ${
            scrolled ? 'glass-nav shadow-[0_12px_40px_rgba(0,0,0,0.45)]' : 'border border-transparent bg-transparent'
          }`}
        >
          {/* Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: manualReduce ? 'auto' : 'smooth' })
            }}
            className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#f4f1ea]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f4f1ea]/15 bg-[#0e1219] font-serif text-base italic text-[#f4f1ea] transition-colors group-hover:border-[#38e1ff]/60">
              A<span className="text-[#38e1ff]">.</span>
            </span>
            <span className="hidden sm:inline">
              {profile.name}
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`relative isolate rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                    isActive ? 'text-[#f4f1ea]' : 'text-[#9aa2b1] hover:text-[#f4f1ea]'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full border border-[#f4f1ea]/14 bg-[#f4f1ea]/[0.08]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleReduced}
              aria-label={manualReduce ? 'Enable motion effects' : 'Reduce motion effects'}
              title={manualReduce ? 'Enable motion' : 'Reduce motion'}
              className="hidden h-8 items-center gap-1.5 rounded-full border border-[#f4f1ea]/10 px-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9aa2b1] transition-colors hover:border-[#f4f1ea]/25 hover:text-[#f4f1ea] sm:inline-flex cursor-pointer"
            >
              {manualReduce ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              <span>{manualReduce ? 'Motion Off' : 'Motion'}</span>
            </button>

            <button
              type="button"
              onClick={() => jumpTo('resume')}
              className="hidden items-center gap-1 rounded-full border border-[#38e1ff]/35 bg-[#38e1ff]/[0.09] px-3.5 py-1.5 text-[12px] font-medium text-[#dff6fb] transition-colors hover:border-[#38e1ff]/70 hover:bg-[#38e1ff]/[0.16] sm:inline-flex cursor-pointer"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f4f1ea]/14 bg-[#0e1219]/80 text-[#f4f1ea] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Hairline scroll progress rail */}
        <motion.div
          style={{ scaleX }}
          className="mx-auto mt-1 h-[1.5px] max-w-[1320px] origin-left rounded-full bg-gradient-to-r from-[#6ea8fe] via-[#38e1ff] to-[#f4f1ea]/70 opacity-75"
        />
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060709]/96 p-6 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9aa2b1]">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f4f1ea]/15 text-[#f4f1ea] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.35 }}
                  onClick={() => jumpTo(item.id)}
                  className="flex items-baseline gap-4 border-b border-[#f4f1ea]/8 pb-3 text-left cursor-pointer"
                >
                  <span className="font-mono text-xs text-[#38e1ff]">0{idx + 1}</span>
                  <span className="text-3xl font-medium tracking-tight text-[#f4f1ea]">
                    {item.label}
                  </span>
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => jumpTo('resume')}
                className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#38e1ff]/45 bg-[#38e1ff]/10 px-5 py-2.5 text-sm font-medium text-[#dff6fb] cursor-pointer"
              >
                Download Resume <ArrowUpRight className="h-4 w-4" />
              </button>
            </nav>

            <div className="flex items-center justify-between border-t border-[#f4f1ea]/10 pt-4 text-xs text-[#9aa2b1]">
              <span>{profile.location}</span>
              <button
                type="button"
                onClick={toggleReduced}
                className="font-mono uppercase tracking-[0.16em] text-[#f4f1ea] cursor-pointer"
              >
                {manualReduce ? 'Enable Motion' : 'Reduce Motion'}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
