import { X, Check } from 'lucide-react'
import { Section, FadeIn, Stagger, StaggerItem } from './ui'

const problems = [
  'Endless grammar drills that never stick',
  'Flashcards that feel like homework',
  'Repeating the same lessons until you quit',
  'Motivation that dies after week two',
  'Textbook phrases that never sound like real conversations',
]

const solutions = [
  'Learn while you scroll — like your favorite feed',
  'Bite-sized lessons you finish in seconds',
  'Instant explanations the moment you get stuck',
  'Anime-inspired examples that make real Japanese feel familiar',
  'A habit that fits into the time you already waste',
]

export function Problem() {
  return (
    <Section className="py-20 sm:py-28">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">The problem</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Most Japanese apps feel like school.
          <span className="gradient-text"> Yours shouldn&apos;t.</span>
        </h2>
        <p className="mt-4 text-muted">
          You open them with good intentions. Ten minutes later, you&apos;re back on social media —
          because learning never competed with the scroll.
        </p>
      </FadeIn>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <Stagger className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-muted">
            The old way
          </p>
          <ul className="space-y-4">
            {problems.map((item) => (
              <StaggerItem key={item} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-zinc-400">
                  <X size={13} strokeWidth={2.5} />
                </span>
                <span className="text-[15px] leading-snug text-ink-soft">{item}</span>
              </StaggerItem>
            ))}
          </ul>
        </Stagger>

        <Stagger className="rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-500/[0.12] to-cyan-300/[0.08] p-6 sm:p-8">
          <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-sky-300">
            With KOTO
          </p>
          <ul className="space-y-4">
            {solutions.map((item) => (
              <StaggerItem key={item} className="flex gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 text-white">
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span className="text-[15px] leading-snug text-ink">{item}</span>
              </StaggerItem>
            ))}
          </ul>
        </Stagger>
      </div>
    </Section>
  )
}
