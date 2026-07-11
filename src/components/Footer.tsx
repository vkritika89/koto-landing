export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 text-sm font-bold">
              K
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight">KOTO</span>
              <span className="text-[10px] font-medium tracking-tight text-zinc-500">
                Learn Japanese. One Scroll at a Time.
              </span>
            </span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
            Learn Japanese. One Scroll at a Time. Built for people who live in their feed.
          </p>
        </div>

        <div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Social</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Discord
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} KOTO. All rights reserved.</p>
          <p>Made for learners who scroll.</p>
        </div>
      </div>
    </footer>
  )
}
