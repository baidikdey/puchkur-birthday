import { ArrowUp, Heart } from 'lucide-react';
import { PetalLayer } from './PetalLayer';

interface FinalEndingSectionProps {
  onReplayUniverse: () => void;
}

export function FinalEndingSection({ onReplayUniverse }: FinalEndingSectionProps) {
  return (
    <section
      id="final-ending"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-32 sm:px-8 sm:pt-32"
    >
      <PetalLayer count={18} variant="mixed" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(253,230,138,0.16),rgba(190,24,93,0.18)_42%,rgba(6,5,10,0.95)_80%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Giant Moon & Two Silhouettes Holding Hands */}
        <div className="relative w-full max-w-2xl">
          <svg viewBox="0 0 640 310" className="w-full" fill="none">
            <defs>
              <radialGradient id="finalMoonHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.98" />
                <stop offset="52%" stopColor="#f28ba8" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#06050a" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Giant Luminous Moon */}
            <circle cx="320" cy="138" r="135" fill="url(#finalMoonHalo)" />
            <circle cx="320" cy="138" r="78" fill="#fef3c7" opacity="0.95" />

            {/* Soft Ground */}
            <path
              d="M40 278 Q 320 250, 600 278 L 600 310 L 40 310 Z"
              fill="#07040a"
            />
            <path
              d="M40 278 Q 320 250, 600 278"
              stroke="#eec887"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />

            {/* Couple Silhouettes Standing Together Holding Hands */}
            <g transform="translate(274, 134)">
              {/* Boy */}
              <circle cx="24" cy="18" r="11.5" fill="#060409" stroke="#eec887" strokeOpacity="0.5" strokeWidth="1" />
              <path
                d="M12 31 C12 29, 35 29, 36 33 L38 74 L32 76 L30 132 L23 132 L22 86 L19 132 L12 132 L11 76 L8 73 Z"
                fill="#060409"
                stroke="#eec887"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* Girl */}
              <circle cx="68" cy="24" r="10.5" fill="#060409" stroke="#f28ba8" strokeOpacity="0.55" strokeWidth="1" />
              <path d="M73 19 C81 26, 82 41, 76 52 C71 46, 70 36, 70 28 Z" fill="#060409" />
              <path
                d="M57 36 C57 34, 78 34, 79 38 L81 66 L90 108 L76 108 L74 132 L68 132 L68 108 L64 132 L58 132 L58 108 L48 108 L54 66 Z"
                fill="#060409"
                stroke="#f28ba8"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              {/* Clasped Hands */}
              <path
                d="M35 58 Q 46 66, 57 60"
                stroke="#f28ba8"
                strokeOpacity="0.85"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* Exact Final Tribute */}
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#fef3c7] sm:text-6xl">
          HAPPY BIRTHDAY, RUHI ❤️
        </h2>

        <div className="mt-8 max-w-xl space-y-5 font-display text-xl leading-relaxed text-[#e7d6df] sm:text-2xl">
          <p>You are one of the most beautiful parts of my life.</p>
          <p className="text-[#f28ba8]">Thank you for being YOU.</p>
          <p>I wish to celebrate countless more birthdays with you.</p>
          <p>
            No matter where life takes us,
            <br />
            I hope I always get to stand beside you,
            <br />
            hold your hand, and see that beautiful smile.
          </p>
          <p className="text-[#fef3c7]">You are my favourite person.</p>
          <p className="italic text-[#cbb6f8]">Today, tomorrow, and always.</p>
        </div>

        {/* Final Iconic Statement */}
        <div className="mt-14 rounded-3xl border border-[#eec887]/35 bg-[#160814]/80 px-7 py-9 shadow-[0_0_60px_rgba(242,139,168,0.18)] backdrop-blur-md">
          <p className="font-display text-2xl font-semibold tracking-wider text-[#fef3c7] sm:text-4xl [text-wrap:balance]">
            FOREVER HAS A BEAUTIFUL NAME.
            <br />
            <span className="mt-2 block text-[#f28ba8]">AND FOR ME, IT&apos;S YOU. ❤️</span>
          </p>

          {/* Glowing Heart Constellation Animation */}
          <div className="mt-8 flex justify-center">
            <div className="relative flex items-center justify-center">
              <div className="absolute h-20 w-20 rounded-full bg-[#f28ba8]/20 blur-xl" />
              <Heart className="animate-heart-pulse h-14 w-14 fill-[#f28ba8] text-[#fef3c7]" />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onReplayUniverse}
          className="mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#c9b9c2] transition-colors hover:border-[#eec887]/50 hover:text-[#fef3c7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887]"
        >
          <ArrowUp className="h-4 w-4" />
          <span>BACK TO THE STARS</span>
        </button>
      </div>
    </section>
  );
}
