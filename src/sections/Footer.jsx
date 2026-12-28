import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { useLocalTime } from '../hooks/useLocalTime'

export function Footer({ reduced }) {
  const localTime = useLocalTime(profile.timezone)

  const verifiedSocials = profile.socials.filter((s) => Boolean(s.url))

  return (
    <footer className="border-t border-[#f4f1ea]/10 bg-[#050608] py-14">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#38e1ff]">
              {profile.role}
            </p>
            <p className="mt-2 font-serif text-[clamp(2rem,4.5vw,3.5rem)] italic leading-none text-[#f4f1ea]">
              {profile.name}.
            </p>
            <p className="mt-3 text-sm text-[#9aa2b1]">
              {profile.location} {localTime ? `· ${localTime}` : ''}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap gap-5 text-sm text-[#9aa2b1]">
              {verifiedSocials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.id === 'email' ? undefined : '_blank'}
                  rel={s.id === 'email' ? undefined : 'noreferrer'}
                  className="transition-colors hover:text-[#f4f1ea]"
                >
                  {s.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#f4f1ea]/14 px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#cfd5e0] transition-colors hover:border-[#38e1ff]/60 hover:text-[#38e1ff] cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Back to Top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#f4f1ea]/8 pt-6 text-xs text-[#7c8594] sm:flex-row">
          <span>&copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite, Tailwind CSS &amp; Motion.</span>
          <span>Data-driven architecture — edit content in <code className="font-mono text-[#9aa2b1]">src/data/</code>.</span>
        </div>
      </div>
    </footer>
  )
}
