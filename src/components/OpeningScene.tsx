import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface OpeningSceneProps {
  onEnter: () => void;
}

export function OpeningScene({ onEnter }: OpeningSceneProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const loadTimer = window.setTimeout(() => setIsLoaded(true), 650);
    const step2Timer = window.setTimeout(() => setStep(2), 2400);
    const step3Timer = window.setTimeout(() => setStep(3), 4200);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(step2Timer);
      clearTimeout(step3Timer);
    };
  }, []);

  const handleEnterClick = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      onEnter();
    }, 950);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#050408] transition-all duration-1000 ${
        isTransitioning ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Initial Elegant Loading Veil */}
      <div
        className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040307] transition-opacity duration-700 ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="h-12 w-12 rounded-full border border-[#eec887]/30 border-t-[#eec887] animate-spin" />
        <p className="mt-4 font-display text-lg tracking-widest text-[#eec887]/80">
          Preparing her sky...
        </p>
      </div>

      {/* Deep Radial Midnight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(238,200,135,0.12),rgba(88,28,65,0.14)_38%,rgba(5,4,8,0.96)_76%)]"
      />

      {/* Glowing Moon & Slowly Moving Clouds */}
      <div aria-hidden="true" className="relative mt-8 flex w-full flex-col items-center sm:mt-12">
        <div className="relative flex items-center justify-center">
          <div className="h-28 w-28 rounded-full bg-[#fef3c7] shadow-[0_0_65px_18px_rgba(253,230,138,0.22),0_0_120px_40px_rgba(242,139,168,0.12)] sm:h-36 sm:w-36" />
          {/* Subtle Moon Surface Shading */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_30%,rgba(255,255,255,0.45),transparent_55%),radial-gradient(circle_at_72%_68%,rgba(180,145,110,0.24),transparent_42%)]" />
        </div>

        {/* Slowly Moving Translucent Clouds */}
        <svg
          viewBox="0 0 1200 180"
          className="animate-clouds pointer-events-none -mt-12 w-[130%] max-w-none opacity-35 sm:-mt-16"
          fill="none"
        >
          <path
            d="M50 120 C120 75, 220 80, 280 108 C330 70, 440 72, 495 112 C540 90, 620 96, 650 125 L50 125 Z"
            fill="url(#cloudGrad1)"
          />
          <path
            d="M540 135 C620 85, 740 88, 810 118 C870 76, 990 82, 1060 122 C1105 98, 1170 106, 1190 135 Z"
            fill="url(#cloudGrad2)"
          />
          <defs>
            <linearGradient id="cloudGrad1" x1="50" y1="80" x2="650" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor="#cbb6f8" stopOpacity="0.22" />
              <stop offset="1" stopColor="#f28ba8" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="cloudGrad2" x1="540" y1="80" x2="1190" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="#eec887" stopOpacity="0.18" />
              <stop offset="1" stopColor="#cbb6f8" stopOpacity="0.06" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Narrative Centerpiece */}
      <main className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <p
          className={`font-display text-2xl font-normal leading-relaxed tracking-wide text-[#faf4f6]/90 transition-all duration-1000 sm:text-3xl ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          Somewhere in this beautiful universe...
        </p>

        <p
          className={`mt-4 font-display text-xl italic leading-relaxed text-[#eec887] transition-all duration-1000 sm:text-2xl ${
            step >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          There&apos;s one person who makes my world complete.
        </p>

        <div
          className={`mt-8 flex flex-col items-center transition-all duration-1000 ${
            step >= 3 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
          }`}
        >
          <h1 className="font-display text-3xl font-semibold tracking-wide text-[#fce7f3] sm:text-5xl">
            Hey, Ruhi... ❤️
          </h1>
          <p className="mt-3 text-base text-[#c9b9c2] sm:text-lg">
            This little universe is only for you.
          </p>

          <button
            type="button"
            onClick={handleEnterClick}
            className="group relative mt-8 inline-flex min-h-[48px] items-center gap-3 overflow-hidden rounded-full border border-[#eec887]/55 bg-gradient-to-r from-[#3a1226]/90 via-[#290d1c]/95 to-[#3a1226]/90 px-8 py-3.5 text-sm font-semibold tracking-[0.18em] text-[#fef3c7] shadow-[0_0_32px_rgba(242,139,168,0.28)] transition-all duration-300 hover:scale-[1.03] hover:border-[#eec887] hover:shadow-[0_0_45px_rgba(238,200,135,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eec887] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4 text-[#eec887] transition-transform duration-300 group-hover:rotate-12" />
            <span className="whitespace-nowrap">ENTER YOUR UNIVERSE</span>
          </button>
        </div>
      </main>

      {/* Two Distant Romantic Silhouettes on Moonlit Horizon */}
      <div aria-hidden="true" className="relative w-full max-w-5xl px-4">
        <svg viewBox="0 0 1000 180" className="w-full" fill="none">
          {/* Horizon Hill */}
          <path
            d="M0 150 Q 250 115, 500 134 T 1000 146 L 1000 180 L 0 180 Z"
            fill="#0b0710"
          />
          <path
            d="M0 150 Q 250 115, 500 134 T 1000 146"
            stroke="url(#horizonRim)"
            strokeWidth="1.5"
          />

          {/* Distant Boy Silhouette (Left) */}
          <g transform="translate(150, 44)">
            <circle cx="16" cy="14" r="8.5" fill="#09070d" stroke="#eec887" strokeOpacity="0.28" strokeWidth="0.8" />
            <path
              d="M8 24 C8 22, 24 22, 24 24 L27 56 L22 56 L21 90 L16.5 90 L16 64 L15.5 90 L11 90 L10 56 L5 56 Z"
              fill="#09070d"
              stroke="#eec887"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
          </g>

          {/* Distant Girl Silhouette (Right) */}
          <g transform="translate(815, 50)">
            <circle cx="16" cy="14" r="8" fill="#09070d" stroke="#f28ba8" strokeOpacity="0.32" strokeWidth="0.8" />
            {/* Flowing Hair */}
            <path d="M10 10 C6 18, 6 28, 11 33 C15 30, 17 22, 16 14 Z" fill="#09070d" />
            {/* Dress & Silhouette */}
            <path
              d="M11 23 C11 22, 21 22, 21 23 L24 44 L31 74 L19 74 L18.5 88 L15.5 88 L15 74 L13.5 88 L10.5 88 L10 74 L2 74 L8 44 Z"
              fill="#09070d"
              stroke="#f28ba8"
              strokeOpacity="0.28"
              strokeWidth="0.8"
            />
          </g>

          <defs>
            <linearGradient id="horizonRim" x1="0" y1="130" x2="1000" y2="146" gradientUnits="userSpaceOnUse">
              <stop stopColor="#eec887" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#f28ba8" stopOpacity="0.35" />
              <stop offset="1" stopColor="#cbb6f8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
