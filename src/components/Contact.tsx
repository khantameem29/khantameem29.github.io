import { useState, type FormEvent } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LuMail, LuSend, LuArrowUpRight, LuCheck, LuLoaderCircle } from 'react-icons/lu'
import { profile } from '../data/portfolio'
import { ext } from './links'
import { Reveal, Section } from './ui'

const channels = [
  { Icon: LuMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: FaLinkedin, label: 'LinkedIn', value: 'in/tameemkhan29', href: profile.linkedin, external: true },
  { Icon: FaGithub, label: 'GitHub', value: 'khantameem29', href: profile.github, external: true },
]

const field =
  'w-full rounded-lg border border-line bg-ink/70 px-4 py-3 text-sm text-head placeholder:text-muted/70 outline-none transition-colors focus:border-sky/70 focus:ring-2 focus:ring-primary/30'

// FormSubmit delivers form posts to this inbox; no account needed (one-time activation by email).
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`

type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = new FormData(form)
    const name = String(f.get('name') ?? '').trim()
    const email = String(f.get('email') ?? '').trim()
    const subject = String(f.get('subject') ?? '').trim() || `Portfolio enquiry from ${name}`
    const message = String(f.get('message') ?? '').trim()
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        // never leave a visitor stuck on "Sending…" if the service hangs
        signal: AbortSignal.timeout(15000),
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio: ${subject}`,
          _replyto: email,
          _template: 'table',
          _honey: String(f.get('_honey') ?? ''), // spam trap: real people leave it empty
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean }
      if (!res.ok || String(data.success) !== 'true') throw new Error('not delivered')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something"
      accent="together"
      intro="I'm currently open to AI engineering and software engineering roles. Whether you have an opportunity, a project or a question, my inbox is open."
      alt
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="flex h-full flex-col gap-3">
            {channels.map(({ Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? ext : {})}
                className="group flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/50 hover:shadow-[0_10px_30px_-12px_rgb(37_99_235/0.5)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-sky transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate text-sm font-medium text-head">{value}</span>
                </span>
                <LuArrowUpRight className="h-4 w-4 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="rounded-2xl border border-line bg-card/80 p-6 backdrop-blur sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Subject</span>
              <input name="subject" placeholder="Role, project or question" className={field} />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Message</span>
              <textarea name="message" required rows={5} placeholder="Tell me a bit about it…" className={`${field} resize-y`} />
            </label>
            {/* spam trap, hidden from people */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-glow mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d4ed8] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {status === 'sending' ? (
                <>
                  <LuLoaderCircle className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <LuSend className="h-4 w-4" /> Send Message
                </>
              )}
            </button>
            <p className="mt-4 text-xs text-muted" aria-live="polite">
              {status === 'sent' ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <LuCheck className="h-3.5 w-3.5" /> Thanks! Your message has been sent. I'll get back to you soon.
                </span>
              ) : status === 'error' ? (
                <span className="text-red-400">
                  Sorry, the message couldn't be sent. Please email me directly at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold text-sky underline">
                    {profile.email}
                  </a>
                  .
                </span>
              ) : (
                'Your message goes straight to my inbox.'
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
