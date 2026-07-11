import {
  Infinity as InfinityIcon,
  Sparkles,
  Bookmark,
  Flame,
  Volume2,
  BookOpen,
  SlidersHorizontal,
  GraduationCap,
  WifiOff,
} from 'lucide-react'
import { Section, FadeIn, Stagger, StaggerItem } from './ui'

const features = [
  {
    icon: InfinityIcon,
    title: 'Infinite learning feed',
    body: 'An endless stream of short lessons tuned to your level — swipe whenever you have a minute.',
  },
  {
    icon: Sparkles,
    title: 'AI vocabulary explanations',
    body: 'Tap any word for a clear, contextual explanation — not a wall of dictionary entries.',
  },
  {
    icon: Bookmark,
    title: 'Save favorite words',
    body: 'Bookmark what matters. Build a personal deck from the lessons you actually watch.',
  },
  {
    icon: Flame,
    title: 'Daily streaks',
    body: 'Gentle accountability that rewards showing up — even for a two-minute session.',
  },
  {
    icon: Volume2,
    title: 'Pronunciation help',
    body: 'Hear natural speech on every lesson so your ear learns alongside your eyes.',
  },
  {
    icon: BookOpen,
    title: 'Grammar breakdown',
    body: 'Particles, conjugations, and patterns explained in plain English when you need them.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Personalized feed',
    body: 'The more you watch and save, the smarter your next swipe gets.',
  },
  {
    icon: GraduationCap,
    title: 'JLPT learning path',
    body: 'Optional structured tracks from N5 upward — without killing the scroll vibe.',
  },
  {
    icon: WifiOff,
    title: 'Offline saved lessons',
    body: 'Download favorites for the train or flight.',
    soon: true,
  },
]

export function Features() {
  return (
    <Section id="features" className="py-20 sm:py-28">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Features</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Everything you need.
          <span className="gradient-text"> Nothing that slows you down.</span>
        </h2>
        <p className="mt-4 text-muted">
          Designed for people who want progress without another study schedule.
        </p>
      </FadeIn>

      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, body, soon }) => (
          <StaggerItem
            key={title}
            className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-300/10 text-sky-300 transition group-hover:from-blue-600 group-hover:to-cyan-400 group-hover:text-white">
                <Icon size={20} strokeWidth={2} />
              </span>
              {soon && (
                <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted ring-1 ring-white/10">
                  Coming soon
                </span>
              )}
            </div>
            <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-ink">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
