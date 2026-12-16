import { useEffect, useState } from 'react';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import { PERSONAL_LOVE_LETTER_PARAGRAPHS } from '../data/universeContent';
import { PetalLayer } from './PetalLayer';

export function LoveLetterSection() {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'unfolded'>('sealed');
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    if (stage !== 'unfolded') return;

    setVisibleLines(1);
    const timers: number[] = [];
    PERSONAL_LOVE_LETTER_PARAGRAPHS.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setVisibleLines(idx + 1);
      }, idx * 700);
      timers.push(t);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [stage]);

  const handleOpenLetter = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('unfolded');
    }, 1150);
  };

  const handleReset = () => {
    setVisibleLines(0);
    setStage('sealed');
  };

  const showAllNow = () => {
    setVisibleLines(PERSONAL_LOVE_LETTER_PARAGRAPHS.length);
  };

  return (
    <section
      id="love-letter"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Soft Rose-Pink Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(242,139,168,0.2),rgba(88,20,54,0.34)_44%,rgba(6,5,10,0.92)_78%)]"
      />
      <PetalLayer count={14} variant="rose" />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/85 uppercase">
          Chapter V · From My Heart To Yours
        </p>

        <h2 className="mt-4 max-w-xl font-display text-3xl font-medium leading-snug text-[#faf4f6] sm:text-5xl [text-wrap:balance]">
          There&apos;s something from my heart that I want you to read...
        </h2>

        {/* Animated Envelope Stage */}
        {stage !== 'unfolded' && (
          <div className="mt-12 flex flex-col items-center">
            <div className="animate-float-slow perspective-1000 relative h-56 w-[300px] sm:h-64 sm:w-[360px]">
              {/* Envelope Back & Interior */}
              <div className="relative h-full w-full rounded-2xl border border-[#eec887]/40 bg-gradient-to-b from-[#3d1127] to-[#240917] shadow-[0_24px_70px_rgba(242,139,168,0.22)]">
                {/* Sliding Letter Preview Inside Envelope */}
                <div
                  className={`absolute inset-x-4 top-4 bottom-4 rounded-xl bg-[#fdf6ee] p-4 shadow-md transition-transform duration-1000 ease-out ${
                    stage === 'opening' ? '-translate-y-24 scale-105' : 'translate-y-0'
                  }`}
                >
                  <div className="h-full w-full rounded-lg border border-[#d6b384]/40 p-3 text-left">
                    <p className="font-letter text-sm text-[#581c38]">আমার পুচকু সোনা ,</p>
                    <div className="mt-2 space-y-1.5 opacity-40">
                      <div className="h-1.5 w-4/5 rounded bg-[#9d5c78]" />
                      <div className="h-1.5 w-3/5 rounded bg-[#9d5c78]" />
                      <div className="h-1.5 w-2/3 rounded bg-[#9d5c78]" />
                    </div>
                  </div>
                </div>

                {/* Envelope Left & Right Pocket Folds */}
                <svg
                  viewBox="0 0 360 256"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path d="M0 0 L180 135 L0 256 Z" fill="#4f1632" />
                  <path d="M360 0 L180 135 L360 256 Z" fill="#45132c" />
                  <path d="M0 256 L180 118 L360 256 Z" fill="#5e1b3d" />
                  <path
                    d="M0 256 L180 118 L360 256"
                    stroke="#eec887"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                    fill="none"
                  />
                </svg>

                {/* Top Envelope Flap (3D Rotate Open) */}
                <div
                  className={`preserve-3d absolute inset-x-0 top-0 h-[56%] origin-top transition-transform duration-700 ease-in-out ${
                    stage === 'opening' ? '[transform:rotateX(175deg)] z-0' : 'z-20 [transform:rotateX(0deg)]'
                  }`}
                >
                  <svg viewBox="0 0 360 144" className="h-full w-full" preserveAspectRatio="none">
                    <path d="M0 0 L360 0 L180 142 Z" fill="#6b1f45" />
                    <path
                      d="M0 0 L180 142 L360 0"
                      stroke="#eec887"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                      fill="none"
                    />
                  </svg>
                </div>

                {/* Wax Heart Seal */}
                <div
                  className={`absolute left-1/2 top-[52%] z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                    stage === 'opening' ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#fde68a]/60 bg-gradient-to-br from-[#be185d] to-[#831843] shadow-[0_0_24px_rgba(242,139,168,0.55)]">
                    <Heart className="h-6 w-6 fill-[#fef3c7] text-[#fef3c7]" />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenLetter}
              disabled={stage === 'opening'}
              className="mt-10 inline-flex min-h-[48px] items-center gap-3 rounded-full border border-[#eec887]/60 bg-gradient-to-r from-[#581637] via-[#711b47] to-[#581637] px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#fef3c7] shadow-[0_0_35px_rgba(242,139,168,0.35)] transition-all hover:scale-[1.03] hover:border-[#eec887] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eec887] active:scale-[0.98] disabled:opacity-70"
            >
              <MailOpen className="h-4 w-4 text-[#eec887]" />
              <span>OPEN MY LETTER ❤️</span>
            </button>
          </div>
        )}

        {/* Unfolded Handwritten Letter */}
        {stage === 'unfolded' && (
          <div className="mt-10 w-full max-w-2xl animate-[fadeIn_0.8s_ease-out]">
            <article className="relative overflow-hidden rounded-3xl border border-[#eec887]/45 bg-gradient-to-b from-[#fdf8f2] via-[#fbf2e8] to-[#f8eadc] p-6 text-left text-[#2a121e] shadow-[0_28px_90px_rgba(0,0,0,0.72),0_0_50px_rgba(242,139,168,0.2)] sm:p-11">
              {/* Subtle Parchment Inner Frame */}
              <div className="rounded-2xl border border-[#c9986b]/30 p-5 sm:p-8">
                <div className="space-y-5">
                  {PERSONAL_LOVE_LETTER_PARAGRAPHS.map((paragraph, idx) => {
                    const isVisible = idx < visibleLines;
                    const isLast = idx === PERSONAL_LOVE_LETTER_PARAGRAPHS.length - 1;
                    return (
                      <p
                        key={idx}
                        className={`font-letter text-[18px] leading-[1.9] transition-all duration-1000 sm:text-[21px] ${
                          isLast ? 'font-semibold text-[#881337]' : 'font-medium text-[#2f1221]'
                        } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
                      >
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Glowing Heart at the End */}
                <div
                  className={`mt-8 flex flex-col items-center justify-center border-t border-[#c9986b]/25 pt-6 transition-all duration-1000 ${
                    visibleLines >= PERSONAL_LOVE_LETTER_PARAGRAPHS.length
                      ? 'opacity-100'
                      : 'opacity-0'
                  }`}
                >
                  <Heart className="animate-heart-pulse h-9 w-9 fill-[#be185d] text-[#be185d]" />
                  <p className="mt-2 font-display text-sm italic text-[#6d354f]">
                    Yours, always.
                  </p>
                </div>
              </div>
            </article>

            {/* Letter Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {visibleLines < PERSONAL_LOVE_LETTER_PARAGRAPHS.length && (
                <button
                  type="button"
                  onClick={showAllNow}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#eec887]/40 bg-white/5 px-5 py-2 text-xs font-medium text-[#fef3c7] transition-colors hover:bg-white/10"
                >
                  Reveal Full Letter
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium text-[#c9b9c2] transition-colors hover:border-[#f28ba8]/45 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Fold Envelope Again</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
