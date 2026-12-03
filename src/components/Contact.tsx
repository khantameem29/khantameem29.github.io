import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { LuMail, LuSend, LuArrowUpRight, LuCheck, LuCopy } from 'react-icons/lu'
import { profile } from '../data/portfolio'
import { ext } from './links'
import { Reveal, Section } from './ui'

const channels = [
  { Icon: LuMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { Icon: FaLinkedin, label: 'LinkedIn', value: 'in/tameemkhan29', href: profile.linkedin, external: true },
  { Icon: FaGithub, label: 'GitHub', value: 'khantameem29', href: profile.github, external: true },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt("Copy my email address:", profile.email)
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
          <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-card/80 p-6 backdrop-blur sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-sky">
              <LuMail className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-xl font-semibold text-head sm:text-2xl">Have an opportunity or a project in mind?</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Send me an email with a few lines about the role or idea. I read every message and reply as soon as I can.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
                className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d4ed8] sm:w-auto"
              >
                <LuSend className="h-4 w-4" /> Email me
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line bg-ink/40 px-5 py-3 text-sm font-semibold text-head transition-colors hover:border-sky/60 hover:text-sky sm:w-auto"
              >
                {copied ? <LuCheck className="h-4 w-4 text-emerald-400" /> : <LuCopy className="h-4 w-4" />}
                {copied ? "Copied!" : "Copy address"}
              </button>
            </div>
            <p className="mt-4 text-xs text-muted" aria-live="polite">{profile.email}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
