import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bookmark, Volume2 } from 'lucide-react'
import { AnimeArtwork } from './AnimeArtwork'

type Lesson = {
  id: string
  japanese: string
  reading: string
  english: string
  tag: string
  accent: string
  art: 'city' | 'festival' | 'train' | 'study'
}

const lessons: Lesson[] = [
  {
    id: '1',
    japanese: '今日はいい天気ですね。',
    reading: 'きょうは いい てんき ですね',
    english: "Nice weather today, isn't it?",
    tag: 'Daily life',
    accent: 'from-blue-700/95 to-cyan-500/80',
    art: 'city',
  },
  {
    id: '2',
    japanese: 'ちょっと待ってください。',
    reading: 'ちょっと まって ください',
    english: 'Please wait a moment.',
    tag: 'Polite phrases',
    accent: 'from-sky-700/95 to-blue-500/80',
    art: 'study',
  },
  {
    id: '3',
    japanese: 'このアニメ、好き？',
    reading: 'この あにめ、すき？',
    english: 'Do you like this anime?',
    tag: 'Casual talk',
    accent: 'from-blue-600/95 to-slate-800/90',
    art: 'festival',
  },
  {
    id: '4',
    japanese: '駅はどこですか？',
    reading: 'えきは どこ ですか',
    english: 'Where is the station?',
    tag: 'Travel',
    accent: 'from-slate-800/95 to-sky-600/80',
    art: 'train',
  },
]

function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <div className={`relative flex h-full flex-col justify-end overflow-hidden rounded-[1.6rem] bg-gradient-to-br ${lesson.accent} p-5 text-white`}>
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
        <div className="absolute bottom-16 left-4 h-24 w-24 rounded-full bg-black/20 blur-xl" />
      </div>

      <div className="relative mb-auto flex items-start justify-between">
        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
          {lesson.tag}
        </span>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm"
          aria-hidden
          tabIndex={-1}
        >
          <Bookmark size={14} />
        </button>
      </div>

      <AnimeArtwork variant={lesson.art} className="relative mb-4 h-52 shadow-2xl shadow-black/20" />

      <div className="relative space-y-3 rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-sm">
        <p className="font-display text-[1.35rem] font-bold leading-snug tracking-tight">
          {lesson.japanese}
        </p>
        <p className="text-[11px] text-white/70">{lesson.reading}</p>
        <p className="text-sm font-medium text-white/95">{lesson.english}</p>

        <div className="flex items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium backdrop-blur-sm">
            <Volume2 size={11} />
            Tap a word
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium backdrop-blur-sm">
            AI explain
          </span>
        </div>
      </div>
    </div>
  )
}

export function PhoneMockup() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % lessons.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative mx-auto w-[260px] sm:w-[280px]">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-blue-500/20 to-cyan-300/20 blur-2xl" aria-hidden />
      <div className="phone-frame relative overflow-hidden rounded-[2.4rem] p-[10px]">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-zinc-950">
          <div className="absolute left-1/2 top-2.5 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex h-[520px] flex-col bg-zinc-950 pt-8">
            <div className="flex items-center justify-between px-4 pb-2">
              <span className="text-xs font-semibold text-white">For You</span>
              <span className="text-[10px] text-white/50">Following</span>
            </div>
            <div className="feed-mask relative flex-1 overflow-hidden px-2.5 pb-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lessons[index].id}
                  className="h-full"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <LessonCard lesson={lessons[index]} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-around border-t border-white/10 px-2 py-2.5 text-[10px] text-white/50">
              <span className="font-medium text-white">Home</span>
              <span>Saved</span>
              <span>Streak</span>
              <span>Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
