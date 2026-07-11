import { type ReactNode } from 'react'
import { AnimeArtwork } from './AnimeArtwork'
import { Section, FadeIn, Stagger, StaggerItem } from './ui'

type Screen = {
  name: string
  label: string
  content: ReactNode
}

function MiniPhone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="h-[390px] w-[180px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900 p-1.5 shadow-xl shadow-blue-500/20 sm:h-[410px] sm:w-[200px]">
        <div className="h-full overflow-hidden rounded-[1.35rem] bg-zinc-950">
          <div className="mx-auto mt-2 h-3.5 w-16 rounded-full bg-black" />
          <div className="h-[calc(100%-1.375rem)] overflow-hidden px-3 pb-4 pt-3">{children}</div>
        </div>
      </div>
      <p className="text-sm font-semibold text-ink">{label}</p>
    </div>
  )
}

const screens: Screen[] = [
  {
    name: 'feed',
    label: 'Home Feed',
    content: (
      <div className="space-y-3">
        <div className="flex justify-between text-[10px] text-white/60">
          <span className="font-semibold text-white">For You</span>
          <span>Following</span>
        </div>
        <AnimeArtwork variant="city" className="h-36" />
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 p-4 text-white">
          <p className="text-[10px] opacity-70">Daily life</p>
          <p className="mt-2 font-display text-base font-bold leading-snug">明日、会いましょう。</p>
          <p className="mt-2 text-[11px] opacity-90">Let&apos;s meet tomorrow.</p>
          <div className="mt-3 flex gap-1.5">
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px]">明日</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px]">会う</span>
          </div>
        </div>
        <div className="rounded-2xl bg-zinc-800/80 p-3 opacity-50">
          <p className="font-display text-sm text-white">頑張って！</p>
        </div>
      </div>
    ),
  },
  {
    name: 'vocab',
    label: 'Vocabulary Detail',
    content: (
      <div className="space-y-3 text-white">
        <p className="text-[10px] text-white/50">Word detail</p>
        <AnimeArtwork variant="study" className="h-24" />
        <p className="font-display text-2xl font-bold">頑張る</p>
        <p className="text-xs text-sky-200">がんばる · ganbaru</p>
        <p className="text-sm text-white/90">to do one&apos;s best; to persevere</p>
        <div className="rounded-xl bg-white/5 p-3 text-[11px] leading-relaxed text-white/70">
          AI tip: Often used as encouragement — 「頑張って！」means “You got this!”
        </div>
        <button
          type="button"
          className="w-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 py-2 text-[11px] font-semibold"
          tabIndex={-1}
        >
          Save word
        </button>
      </div>
    ),
  },
  {
    name: 'saved',
    label: 'Saved Words',
    content: (
      <div className="space-y-2 text-white">
        <p className="mb-3 text-[10px] text-white/50">Saved · 24 words</p>
        <AnimeArtwork variant="festival" className="mb-3 h-24" />
        {['美味しい', '久しぶり', '大丈夫', 'お願いします'].map((w, i) => (
          <div
            key={w}
            className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5"
          >
            <div>
              <p className="text-sm font-semibold">{w}</p>
              <p className="text-[10px] text-white/45">
                {['delicious', 'long time no see', "it's okay", 'please'][i]}
              </p>
            </div>
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
          </div>
        ))}
      </div>
    ),
  },
  {
    name: 'progress',
    label: 'Daily Progress',
    content: (
      <div className="space-y-4 text-white">
        <p className="text-[10px] text-white/50">Today</p>
        <AnimeArtwork variant="train" className="h-24" />
        <div className="text-center">
          <p className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-300">
            12
          </p>
          <p className="mt-1 text-xs text-white/60">lessons watched</p>
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-md ${
                i < 5 ? 'bg-gradient-to-br from-blue-600 to-cyan-400' : 'bg-white/10'
              }`}
            />
          ))}
        </div>
        <p className="text-center text-[11px] text-white/50">5-day streak · keep going</p>
      </div>
    ),
  },
  {
    name: 'profile',
    label: 'Profile',
    content: (
      <div className="space-y-4 text-white">
        <AnimeArtwork variant="profile" className="h-24" />
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-400 font-display text-lg font-bold">
            A
          </div>
          <div>
            <p className="font-semibold">Alex</p>
            <p className="text-[10px] text-white/50">JLPT N4 path</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ['148', 'Words saved'],
            ['32', 'Day streak'],
            ['N4', 'Current level'],
            ['89%', 'Weekly goal'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl bg-white/5 p-3">
              <p className="font-display text-lg font-bold">{v}</p>
              <p className="text-[10px] text-white/45">{l}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export function Screenshots() {
  return (
    <Section className="overflow-hidden border-y border-white/10 bg-surface py-20 sm:py-28">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">Inside the app</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          A feed that feels familiar.
          <span className="gradient-text"> A habit that feels new.</span>
        </h2>
        <p className="mt-4 text-muted">
          Preview of the experience we&apos;re building — polished, focused, and made for your thumb.
        </p>
      </FadeIn>

      <Stagger className="mt-14 flex gap-6 overflow-x-auto pb-4 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:justify-center sm:overflow-visible [&::-webkit-scrollbar]:hidden">
        {screens.map((screen) => (
          <StaggerItem key={screen.name} className="shrink-0">
            <MiniPhone label={screen.label}>{screen.content}</MiniPhone>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
