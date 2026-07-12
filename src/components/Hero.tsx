import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

export function Hero() {
  return (
    <section
      id="top"
      className="bg-mesh relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div
        className="bg-soft-grid pointer-events-none absolute inset-0"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-xl">
          <motion.p
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Waitlist open
          </motion.p>

          <motion.h1
            className="font-display text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            Your next scroll
            <br />
            <span className="gradient-text">should teach you Japanese.</span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            Learn naturally through short, swipeable lessons. Tap any word for
            instant explanations, save vocabulary, and build a daily habit that
            actually sticks.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <a
              href="#waitlist"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110"
            >
              Join the Waitlist
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-6 text-sm font-semibold text-ink transition hover:border-white/20 hover:bg-white/[0.1]"
            >
              <Play size={14} className="fill-ink" />
              Watch Demo
            </a>
          </motion.div>

          <motion.p
            className="mt-5 text-sm text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Built for anime fans, travelers, and anyone tired of boring
            textbooks.
          </motion.p>
        </div>

        <motion.div
          className="flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
