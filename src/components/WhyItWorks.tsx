import { Section, FadeIn } from './ui'

export function WhyItWorks() {
  return (
    <Section id="why" className="py-20 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Why it works</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            You don&apos;t need more willpower.
            <span className="gradient-text"> You need a better loop.</span>
          </h2>
          <p className="mt-5 text-muted leading-relaxed">
            Studying feels like work. Scrolling feels like nothing. KOTO puts Japanese inside
            the behavior you already do every day — so consistency stops being a fight.
          </p>
        </FadeIn>

        <FadeIn delay={0.1} className="space-y-5">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-ink">Instead of studying…</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              You naturally consume dozens — sometimes hundreds — of short lessons. Each one is a
              complete micro-win: hear it, see it, understand it, move on.
            </p>
          </div>
          <div className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.12] to-cyan-300/[0.08] p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-ink">
              Consistency over memorization
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Fluency isn&apos;t built in marathon sessions. It&apos;s built in tiny, repeated
              exposures. Show up for two minutes. Come back tomorrow. That&apos;s the whole game.
            </p>
          </div>
        </FadeIn>
      </div>
    </Section>
  )
}
