import { useState, type FormEvent } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { Section, FadeIn } from './ui'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const perks = [
  'Early access before public launch',
  'Exclusive launch updates in your inbox',
  'Special founding member pricing',
]

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error')
      setMessage('Enter a valid email address.')
      return
    }

    setStatus('loading')
    setMessage('')

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error')
      setMessage('Waitlist is not configured yet. Please try again later.')
      return
    }

    const { error } = await supabase
      .from('waitlist_emails')
      .insert({ email: trimmed.toLowerCase() })

    if (error) {
      if (error.code === '23505') {
        setStatus('success')
        setMessage("You're already on the list. We'll be in touch.")
        setEmail('')
        return
      }

      setStatus('error')
      setMessage('Something went wrong. Please try again.')
      return
    }

    setStatus('success')
    setMessage("You're on the list. We'll be in touch.")
    setEmail('')
  }

  return (
    <Section id="waitlist" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-500/[0.07] via-transparent to-cyan-300/[0.07]"
        aria-hidden
      />

      <FadeIn className="relative mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Waitlist</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Be one of the first learners.
        </h2>
        <p className="mt-4 text-muted">
          Drop your email. We&apos;ll invite you as soon as KOTO is ready — no spam, no
          pressure.
        </p>

        {status === 'success' ? (
          <div
            className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-blue-400/20 bg-white/[0.05] p-8 shadow-lg shadow-blue-500/10"
            role="status"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 text-white">
              <Check size={22} strokeWidth={2.5} />
            </span>
            <p className="font-display text-xl font-semibold text-ink">You&apos;re in.</p>
            <p className="text-sm text-muted">{message}</p>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            noValidate
          >
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status === 'error') setStatus('idle')
              }}
              disabled={status === 'loading'}
              className="h-12 w-full flex-1 rounded-full border border-white/10 bg-white/[0.06] px-5 text-base text-ink outline-none ring-blue-400/30 transition placeholder:text-muted/70 focus:border-sky-300 focus:ring-4 disabled:opacity-60 sm:h-14"
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'waitlist-error' : undefined}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110 disabled:opacity-70 sm:h-14"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Joining…
                </>
              ) : (
                'Join Waitlist'
              )}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p id="waitlist-error" className="mt-3 text-sm text-cyan-300" role="alert">
            {message}
          </p>
        )}

        <div className="mt-10 text-left sm:mx-auto sm:max-w-md">
          <p className="text-sm font-semibold text-ink">Early members receive:</p>
          <ul className="mt-3 space-y-2">
            {perks.map((perk) => (
              <li key={perk} className="flex items-start gap-2.5 text-sm text-muted">
                <Check size={16} className="mt-0.5 shrink-0 text-sky-300" strokeWidth={2.5} />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  )
}
