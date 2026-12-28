import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react'
import { SectionHeader } from '../components/SectionHeader'
import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', scope: 'AI / Development Internship', message: '' })
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFeedback(null)

    if (profile.contactFormEndpoint) {
      setSubmitting(true)
      try {
        const res = await fetch(profile.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error('Request failed')
        setFeedback({ type: 'success', text: 'Message sent! I will reply soon.' })
        setForm({ name: '', email: '', scope: 'AI / Development Internship', message: '' })
      } catch {
        setFeedback({
          type: 'error',
          text: 'Form delivery failed. Please email me directly at ' + profile.email,
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Honest mailto fallback composer
    const subject = encodeURIComponent(`[Portfolio] ${form.scope} — ${form.name}`)
    const body = encodeURIComponent(
      `Hi Abid,\n\n${form.message}\n\n—\nName: ${form.name}\nEmail: ${form.email}\nTopic: ${form.scope}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setFeedback({
      type: 'info',
      text: `Opening your email client addressed to ${profile.email}. You can also copy the address above.`,
    })
  }

  return (
    <section id="contact" className="relative py-14 md:py-20">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SectionHeader
          index="09"
          eyebrow="Contact & Collaboration"
          titleLead="Let’s build something"
          titleAccent="thoughtful together."
          description="Available for AI Engineer Internships, Software / Full Stack opportunities, and select freelance collaborations."
        />

        {/* Collaboration Services */}
        <Reveal className="mb-14">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38e1ff]">
            Ways We Can Work Together
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {profile.services.map((service) => (
              <div
                key={service.index}
                className="flex flex-col justify-between rounded-2xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-5 transition-colors hover:border-[#38e1ff]/35"
              >
                <span className="font-mono text-[10px] text-[#38e1ff]">{service.index}</span>
                <div className="mt-4">
                  <h3 className="text-[15px] font-medium leading-snug text-[#f4f1ea]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#9aa2b1]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Contact Grid: Direct + Form */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Email & Profiles */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#f4f1ea]/12 bg-[#0b0e14] p-6 md:p-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                Direct Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block break-all text-xl font-medium tracking-tight text-[#f4f1ea] transition-colors hover:text-[#38e1ff] md:text-2xl"
              >
                {profile.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-4 py-2 text-xs font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff]"
                >
                  <Mail className="h-3.5 w-3.5" /> Email Me
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f4f1ea]/16 px-4 py-2 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#38e1ff]/60 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#38e1ff]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social profiles */}
            <div className="rounded-3xl border border-[#f4f1ea]/10 bg-[#0b0e14] p-6">
              <p className="mb-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#9aa2b1]">
                Profiles &amp; Links
              </p>
              <div className="divide-y divide-[#f4f1ea]/8">
                {profile.socials.map((social) =>
                  social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target={social.id === 'email' ? undefined : '_blank'}
                      rel={social.id === 'email' ? undefined : 'noreferrer'}
                      className="group flex items-center justify-between py-3 first:pt-0 last:pb-0 transition-colors hover:text-[#38e1ff]"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#f4f1ea] group-hover:text-[#38e1ff]">
                          {social.label}
                        </p>
                        <p className="font-mono text-[11px] text-[#9aa2b1]">{social.handle}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#9aa2b1] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38e1ff]" />
                    </a>
                  ) : (
                    <div
                      key={social.id}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0 opacity-60"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#d3d7e0]">{social.label}</p>
                        <p className="font-mono text-[10.5px] text-[#7c8594]">
                          {social.handle} (src/data/profile.js)
                        </p>
                      </div>
                      <span className="rounded-full border border-[#f4f1ea]/12 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#8d96a6]">
                        Pending URL
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </Reveal>

          {/* Right: Working Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#f4f1ea]/12 bg-[#0b0e14] p-6 md:p-9"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#f4f1ea]">
                  Send a Message
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9aa2b1]">
                  {profile.contactFormEndpoint ? 'Direct Form Service' : 'Opens Email Composer'}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-[#f4f1ea]/12 bg-[#07090d] px-4 py-3 text-sm text-[#f4f1ea] placeholder:text-[#6b7280] focus:border-[#38e1ff]/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-2xl border border-[#f4f1ea]/12 bg-[#07090d] px-4 py-3 text-sm text-[#f4f1ea] placeholder:text-[#6b7280] focus:border-[#38e1ff]/60 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-scope"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1]"
                >
                  Regarding
                </label>
                <select
                  id="contact-scope"
                  value={form.scope}
                  onChange={(e) => setForm((f) => ({ ...f, scope: e.target.value }))}
                  className="w-full rounded-2xl border border-[#f4f1ea]/12 bg-[#07090d] px-4 py-3 text-sm text-[#f4f1ea] focus:border-[#38e1ff]/60 focus:outline-none cursor-pointer"
                >
                  <option>AI / Development Internship</option>
                  <option>Full Stack / Software Role</option>
                  <option>Freelance AI or Web Project</option>
                  <option>Collaboration / Hackathon</option>
                  <option>General Hello</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#9aa2b1]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Share context about the role, project, or timeline..."
                  className="w-full resize-none rounded-2xl border border-[#f4f1ea]/12 bg-[#07090d] px-4 py-3 text-sm text-[#f4f1ea] placeholder:text-[#6b7280] focus:border-[#38e1ff]/60 focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f4f1ea] px-6 py-3 text-sm font-semibold text-[#060709] transition-colors hover:bg-[#38e1ff] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending...' : 'Compose & Send'}</span>
                </button>

                <span className="text-xs text-[#7f8898]">
                  Replies usually within 24–48 hours.
                </span>
              </div>

              {feedback ? (
                <p
                  role="status"
                  className={`mt-4 rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                    feedback.type === 'error'
                      ? 'border-red-400/30 bg-red-500/10 text-red-200'
                      : 'border-[#38e1ff]/30 bg-[#38e1ff]/[0.08] text-[#dff6fb]'
                  }`}
                >
                  {feedback.text}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
