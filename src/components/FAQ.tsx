import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section, FadeIn } from './ui'

const faqs = [
  {
    q: 'When will it launch?',
    a: "We're building in public and opening access in waves. Join the waitlist and you'll hear as soon as your invite is ready — typically we'll share a target window a few weeks before launch.",
  },
  {
    q: 'Is it free?',
    a: "There will be a free tier so anyone can start learning. Premium features (deeper AI explanations, advanced paths, and extras) will be optional. Founding members on the waitlist get special pricing.",
  },
  {
    q: 'Will Android be supported?',
    a: 'Yes. KOTO is planned for both iOS and Android from day one. Waitlist members will get platform-specific updates as beta builds roll out.',
  },
  {
    q: 'Do I need prior Japanese knowledge?',
    a: 'No. Absolute beginners are welcome — the feed starts gentle and ramps up. If you already know some Japanese, personalization will meet you where you are.',
  },
  {
    q: 'Will there be a free trial?',
    a: "Yes. You'll be able to explore core learning without paying. Exact trial length for premium features will be announced closer to launch.",
  },
  {
    q: 'Can I join from any country?',
    a: 'Yes. The waitlist is open worldwide. App store availability may roll out by region at launch, but we intend to support learners globally.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-display text-base font-semibold text-ink sm:text-lg">{q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-8 text-sm leading-relaxed text-muted sm:text-[15px]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  return (
    <Section id="faq" className="border-t border-white/10 bg-surface py-20 sm:py-28">
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-sky-300">FAQ</p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Questions, answered.
        </h2>
      </FadeIn>

      <FadeIn className="mx-auto mt-12 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.04] px-5 sm:px-8">
        {faqs.map((item) => (
          <FaqItem key={item.q} {...item} />
        ))}
      </FadeIn>
    </Section>
  )
}
