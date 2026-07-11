type AnimeArtworkProps = {
  variant?: 'city' | 'festival' | 'train' | 'study' | 'profile'
  className?: string
}

const palettes = {
  city: {
    sky: 'from-slate-950 via-blue-950 to-sky-600',
    hair: 'bg-zinc-950',
    outfit: 'from-blue-500 to-cyan-300',
    glow: 'bg-cyan-300/35',
  },
  festival: {
    sky: 'from-slate-950 via-blue-900 to-cyan-500',
    hair: 'bg-slate-950',
    outfit: 'from-sky-500 to-blue-200',
    glow: 'bg-sky-300/35',
  },
  train: {
    sky: 'from-slate-950 via-blue-950 to-sky-700',
    hair: 'bg-zinc-900',
    outfit: 'from-blue-400 to-cyan-300',
    glow: 'bg-blue-300/35',
  },
  study: {
    sky: 'from-slate-950 via-zinc-900 to-blue-800',
    hair: 'bg-slate-950',
    outfit: 'from-blue-500 to-sky-300',
    glow: 'bg-sky-300/30',
  },
  profile: {
    sky: 'from-zinc-950 via-blue-950 to-cyan-700',
    hair: 'bg-zinc-950',
    outfit: 'from-cyan-300 to-blue-500',
    glow: 'bg-cyan-300/35',
  },
}

export function AnimeArtwork({ variant = 'city', className = '' }: AnimeArtworkProps) {
  const palette = palettes[variant]

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${palette.sky} ${className}`}
      aria-label="Original anime-inspired lesson artwork"
      role="img"
    >
      <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${palette.glow} blur-2xl`} />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />

      {variant === 'train' ? (
        <div className="absolute inset-x-4 top-10 h-20 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
          <div className="absolute left-3 top-3 h-8 w-10 rounded-lg bg-cyan-200/30" />
          <div className="absolute right-3 top-3 h-8 w-10 rounded-lg bg-cyan-200/30" />
          <div className="absolute inset-x-3 bottom-3 h-1 rounded-full bg-white/25" />
        </div>
      ) : (
        <div className="absolute bottom-6 left-5 right-5 flex items-end justify-between gap-3">
          <div className="space-y-1.5">
            <div className="h-12 w-5 rounded-t-lg bg-white/12" />
            <div className="h-8 w-7 rounded-t-lg bg-white/10" />
          </div>
          <div className="space-y-1.5">
            <div className="h-16 w-6 rounded-t-lg bg-white/12" />
            <div className="h-9 w-9 rounded-t-lg bg-white/10" />
          </div>
        </div>
      )}

      <div className="absolute bottom-5 left-1/2 h-28 w-20 -translate-x-1/2">
        <div className={`absolute left-1/2 top-1 h-16 w-16 -translate-x-1/2 rounded-[45%_45%_50%_50%] ${palette.hair}`} />
        <div className={`absolute left-1/2 top-9 h-16 w-20 -translate-x-1/2 rounded-t-[2rem] bg-gradient-to-br ${palette.outfit}`} />
        <div className="absolute left-1/2 top-5 h-12 w-12 -translate-x-1/2 rounded-full bg-[#ffd6c9]" />
        <div className="absolute left-[31px] top-8 h-1.5 w-1.5 rounded-full bg-zinc-950" />
        <div className="absolute right-[31px] top-8 h-1.5 w-1.5 rounded-full bg-zinc-950" />
        <div className="absolute left-1/2 top-[42px] h-1 w-4 -translate-x-1/2 rounded-full bg-sky-400/60" />
        <div className={`absolute left-3 top-4 h-10 w-5 rotate-[-18deg] rounded-full ${palette.hair}`} />
        <div className={`absolute right-3 top-4 h-10 w-5 rotate-[18deg] rounded-full ${palette.hair}`} />
      </div>

      <div className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/20 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/80 backdrop-blur">
        Original art
      </div>
    </div>
  )
}
