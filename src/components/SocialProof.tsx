import { Sparkles, Smartphone, Clapperboard, Rocket } from 'lucide-react'
import { Section, Stagger, StaggerItem } from './ui'

const items = [
  { icon: Rocket, label: 'Launching Soon' },
  { icon: Clapperboard, label: 'Built for Anime Fans' },
  { icon: Sparkles, label: 'Smart Learning' },
  { icon: Smartphone, label: 'iOS & Android' },
]

export function SocialProof() {
  return (
    <Section className="border-y border-white/10 bg-surface py-10">
      <Stagger className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
        {items.map(({ icon: Icon, label }) => (
          <StaggerItem key={label} className="flex items-center justify-center gap-2.5 text-center sm:justify-start">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-sky-300 shadow-sm ring-1 ring-white/10">
              <Icon size={16} strokeWidth={2.2} />
            </span>
            <span className="text-sm font-semibold text-ink-soft">{label}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
