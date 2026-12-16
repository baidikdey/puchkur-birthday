import { useState } from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { REASONS_I_LOVE_YOU } from '../data/universeContent';

export function ReasonsSection() {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);

  const toggleFlip = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const revealAll = () => {
    setFlippedIds(REASONS_I_LOVE_YOU.map((r) => r.id));
  };

  const resetAll = () => {
    setFlippedIds([]);
  };

  return (
    <section id="reasons" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(242,139,168,0.09),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/80 uppercase">
            Chapter IV · Ten Reasons Out Of A Million
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#faf4f6] sm:text-5xl [text-wrap:balance]">
            The Reasons I Love You
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#c9b9c2] sm:text-base">
            Tap any card to flip it open and read what my heart holds for you.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#eec887]/40 bg-[#250e1d]/80 px-5 py-2 text-xs font-medium tracking-wider text-[#fef3c7] transition-colors hover:border-[#eec887] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#eec887]" />
              <span>Reveal All</span>
            </button>
            {flippedIds.length > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium tracking-wider text-[#c9b9c2] transition-colors hover:border-white/30 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Cards</span>
              </button>
            )}
          </div>
        </div>

        {/* 10 Interactive 3D Flip Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {REASONS_I_LOVE_YOU.map((reason) => {
            const isFlipped = flippedIds.includes(reason.id);
            return (
              <button
                key={reason.id}
                type="button"
                aria-pressed={isFlipped}
                onClick={() => toggleFlip(reason.id)}
                className="perspective-1000 group relative min-h-[225px] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f28ba8]"
              >
                <div
                  className={`preserve-3d relative h-full min-h-[225px] w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    isFlipped ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                  }`}
                >
                  {/* Card Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#eec887]/25 bg-gradient-to-b from-[#1a0b17]/90 to-[#0e0610]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-colors group-hover:border-[#f28ba8]/55">
                    <div className="flex items-center justify-between text-xs text-[#eec887]/80">
                      <span className="tabular-nums">
                        {String(reason.id).padStart(2, '0')}
                      </span>
                      <Heart className="h-4 w-4 text-[#f28ba8]/75 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <h3 className="font-display text-2xl font-semibold leading-snug text-[#faf4f6]">
                      {reason.title}
                    </h3>

                    <p className="text-xs font-medium tracking-wider text-[#c9b9c2]/80">
                      Tap to reveal
                    </p>
                  </div>

                  {/* Card Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#f28ba8]/60 bg-gradient-to-b from-[#2f1024]/95 to-[#160814]/98 p-5 shadow-[0_0_32px_rgba(242,139,168,0.22)]">
                    {/* Floating Heart Accents */}
                    <div aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 opacity-25">
                      <Heart className="h-10 w-10 fill-[#f28ba8] text-[#f28ba8]" />
                    </div>

                    <p className="text-xs font-medium tracking-wider text-[#eec887]">
                      {reason.title}
                    </p>

                    <p className="my-auto text-sm leading-relaxed text-[#fce7f3]">
                      {reason.message}
                    </p>

                    <span className="text-[11px] text-[#c9b9c2]/70">
                      Tap to turn back
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
