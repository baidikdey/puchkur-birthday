import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function FirstScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [closer, setCloser] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          window.setTimeout(() => setCloser(true), 350);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const replayAnimation = () => {
    setCloser(false);
    window.setTimeout(() => setCloser(true), 120);
  };

  const floatingHearts = [
    { left: '46%', delay: '0s', size: 14 },
    { left: '51%', delay: '0.9s', size: 18 },
    { left: '48%', delay: '1.8s', size: 12 },
    { left: '53%', delay: '2.5s', size: 15 },
    { left: '45%', delay: '3.1s', size: 11 },
  ];

  return (
    <section
      id="first-scene"
      ref={sectionRef}
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      {/* Atmospheric Moonlight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(199,130,178,0.16),rgba(27,10,20,0.45)_45%,transparent_78%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/80 uppercase">
          Chapter I · Under The Same Sky
        </p>

        {/* Starlit Silhouette Stage */}
        <div className="relative mt-8 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#130a18]/70 via-[#1d0b18]/65 to-[#08050b]/90 px-4 pt-12 pb-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          {/* Glowing Crescent Halo Behind Couple */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,139,168,0.24),rgba(238,200,135,0.08)_50%,transparent_72%)] transition-opacity duration-1000 ${
              closer ? 'opacity-100' : 'opacity-40'
            }`}
          />

          {/* Tiny Glowing Hearts Floating Around Them */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-12 bottom-20 transition-opacity duration-1000 ${
              closer ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {floatingHearts.map((heart, idx) => (
              <svg
                key={idx}
                width={heart.size}
                height={heart.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                className="animate-heart-rise absolute bottom-16 text-[#f28ba8]"
                style={{ left: heart.left, animationDelay: heart.delay }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ))}
          </div>

          <svg viewBox="0 0 640 310" className="relative z-10 w-full" fill="none">
            {/* Ground Shadow & Moonlight Reflection */}
            <ellipse
              cx="320"
              cy="258"
              rx={closer ? 115 : 185}
              ry="14"
              fill="url(#groundGlow)"
              className="transition-all duration-[2000ms] ease-out"
            />
            <path
              d="M20 260 Q 320 242 620 260 L 620 310 L 20 310 Z"
              fill="#07040a"
            />

            {/* Boy Silhouette (Moves Closer From Left) */}
            <g
              style={{
                transform: closer ? 'translateX(76px)' : 'translateX(0px)',
                transition: 'transform 2.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Soft Shadow Behind Boy */}
              <ellipse cx="204" cy="257" rx="22" ry="5" fill="#000000" opacity="0.55" />
              {/* Head */}
              <circle cx="205" cy="96" r="17" fill="#0a060e" stroke="#eec887" strokeOpacity="0.45" strokeWidth="1" />
              {/* Torso & Jacket */}
              <path
                d="M188 117 C188 113, 222 113, 223 119 L226 178 L218 180 L216 254 L206 254 L204 190 L201 254 L191 254 L189 178 L184 176 Z"
                fill="#0a060e"
                stroke="#eec887"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* Reaching Arm toward Girl */}
              <path
                d="M220 124 C232 146, 240 165, 246 177"
                stroke="#0a060e"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <path
                d="M220 124 C232 146, 240 165, 246 177"
                stroke="#eec887"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>

            {/* Girl Silhouette (Moves Closer From Right) */}
            <g
              style={{
                transform: closer ? 'translateX(-76px)' : 'translateX(0px)',
                transition: 'transform 2.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Soft Shadow Behind Girl */}
              <ellipse cx="436" cy="257" rx="24" ry="5" fill="#000000" opacity="0.55" />
              {/* Head & Flowing Hair */}
              <circle cx="435" cy="107" r="15.5" fill="#0a060e" stroke="#f28ba8" strokeOpacity="0.5" strokeWidth="1" />
              <path
                d="M442 98 C453 108, 456 128, 449 147 C443 142, 441 131, 440 121 Z"
                fill="#0a060e"
              />
              {/* Flowing Dress Silhouette */}
              <path
                d="M423 125 C423 122, 446 122, 447 126 L450 162 L463 224 C446 228, 424 228, 412 223 L421 162 Z"
                fill="#0a060e"
                stroke="#f28ba8"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              {/* Legs */}
              <path
                d="M426 225 L425 254 M439 225 L440 254"
                stroke="#0a060e"
                strokeWidth="8.5"
                strokeLinecap="round"
              />
              {/* Reaching Arm toward Boy */}
              <path
                d="M423 131 C411 150, 402 166, 395 177"
                stroke="#0a060e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M423 131 C411 150, 402 166, 395 177"
                stroke="#f28ba8"
                strokeOpacity="0.4"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </g>

            {/* Warm Hand-Clasp Glow when together */}
            <circle
              cx="320"
              cy="177"
              r={closer ? 16 : 0}
              fill="url(#claspGlow)"
              className="transition-all duration-1000 delay-1000"
            />

            <defs>
              <radialGradient id="groundGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f28ba8" stopOpacity="0.36" />
                <stop offset="65%" stopColor="#eec887" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#07040a" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="claspGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
                <stop offset="45%" stopColor="#f28ba8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#f28ba8" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Poetic Copy */}
        <blockquote className="mt-10 max-w-xl font-display text-3xl font-medium leading-snug text-[#faf4f6] sm:text-4xl [text-wrap:balance]">
          &ldquo;If I could create a world,
          <br />
          I would create one where
          <br />
          <span className="text-[#f28ba8]">you are always smiling.</span>&rdquo;
        </blockquote>

        <button
          type="button"
          onClick={replayAnimation}
          className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium tracking-wider text-[#c9b9c2] transition-colors hover:border-[#f28ba8]/45 hover:text-[#faf4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f28ba8]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay Moment</span>
        </button>
      </div>
    </section>
  );
}
