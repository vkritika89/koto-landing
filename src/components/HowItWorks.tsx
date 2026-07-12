import { Section, FadeIn, Stagger, StaggerItem } from './ui'

const steps = [
  {
    step: '01',
    title: 'Watch a short lesson',
    body: 'A real Japanese sentence, spoken clearly, with English right underneath. No chapter menus. No setup.',
  },
  {
    step: '02',
    title: 'Tap any Japanese word',
    body: 'Curious about a particle or a verb form? Tap it. Instant breakdown — reading, meaning, nuance.',
  },
  {
    step: '03',
    title: 'Get an instant explanation',
    body: 'Not a dictionary dump. Context-aware help that matches how the word is used in that exact sentence.',
  },
  {
    step: '04',
    title: 'Keep scrolling',
    body: 'Next lesson. Then the next. The feed adapts to what you save, skip, and struggle with.',
  },
  {
    step: '05',
    title: 'Build vocabulary effortlessly',
    body: 'Words you care about land in your saved list. Review them later — or just keep watching.',
  },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-zinc-950 py-20 text-white sm:py-28">
      <FadeIn className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-200">How it works</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Five seconds to start.
          <br />
          Hours of learning without noticing.
        </h2>
        <p className="mt-4 text-zinc-400">
          Open the feed. Swipe. Learn. That&apos;s the whole product.
        </p>
      </FadeIn>

      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((item, i) => (
          <StaggerItem
            key={item.step}
            className={`rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/20 hover:bg-white/[0.07] ${
              i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <span className="font-display text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-300">
              {item.step}
            </span>
            <h3 className="font-display mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.body}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
