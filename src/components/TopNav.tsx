export function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#06050a]/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#first-scene"
          className="font-display text-xl font-semibold tracking-wide text-[#fef3c7] whitespace-nowrap shrink-0"
        >
          For Ruhi
        </a>

        <nav
          aria-label="Story chapters"
          className="hidden items-center gap-6 text-sm font-medium text-[#c9b9c2] md:flex"
        >
          <a
            href="#celebration"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f28ba8]"
          >
            Birthday
          </a>
          <a
            href="#rose-garden"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f28ba8]"
          >
            Rose Garden
          </a>
          <a
            href="#reasons"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f28ba8]"
          >
            Reasons
          </a>
          <a
            href="#love-letter"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f28ba8]"
          >
            Love Letter
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="#final-ending"
            className="inline-flex min-h-[40px] items-center rounded-full border border-[#f28ba8]/40 bg-[#2b0f1e]/80 px-4 py-2 text-xs font-medium tracking-wider text-[#fce7f3] whitespace-nowrap shrink-0 transition-colors hover:border-[#f28ba8] hover:bg-[#3e162c]"
          >
            Final Wish
          </a>
        </div>
      </div>
    </header>
  );
}
