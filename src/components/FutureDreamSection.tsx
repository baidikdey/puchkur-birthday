export function FutureDreamSection() {
  const floatingHearts = [
    { left: '47%', delay: '0.2s', size: 13 },
    { left: '51%', delay: '1.3s', size: 16 },
    { left: '49%', delay: '2.4s', size: 11 },
  ];

  return (
    <section
      id="future-dream"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(238,200,135,0.14),rgba(70,22,68,0.22)_42%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/80 uppercase">
          Chapter VI · A Little Dream Of Our Future
        </p>

        {/* Cinematic Giant Moon + Two Sitting Silhouettes + Water Reflection */}
        <div className="relative mt-8 w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0b0716]/90 via-[#150a1b]/90 to-[#060409] shadow-[0_24px_85px_rgba(0,0,0,0.75)]">
          {/* Floating Hearts */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {floatingHearts.map((h, idx) => (
              <svg
                key={idx}
                width={h.size}
                height={h.size}
                viewBox="0 0 24 24"
                fill="currentColor"
                className="animate-heart-rise absolute bottom-28 text-[#f28ba8]"
                style={{ left: h.left, animationDelay: h.delay }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ))}
          </div>

          <svg viewBox="0 0 900 390" className="w-full" fill="none">
            <defs>
              <radialGradient id="giantMoonAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
                <stop offset="48%" stopColor="#fde68a" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#0b0716" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lakeReflection" x1="450" y1="268" x2="450" y2="390" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fef3c7" stopOpacity="0.34" />
                <stop offset="0.5" stopColor="#f28ba8" stopOpacity="0.16" />
                <stop offset="1" stopColor="#060409" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Giant Glowing Moon */}
            <circle cx="450" cy="130" r="145" fill="url(#giantMoonAura)" />
            <circle cx="450" cy="130" r="78" fill="#fef3c7" opacity="0.94" />
            <circle cx="426" cy="112" r="14" fill="#e6cfa3" opacity="0.25" />
            <circle cx="472" cy="148" r="18" fill="#e6cfa3" opacity="0.2" />

            {/* Slowly Moving Moonlit Clouds */}
            <g className="animate-clouds" opacity="0.35">
              <path
                d="M120 148 C180 112, 260 118, 315 144 C365 110, 440 118, 480 150 L120 150 Z"
                fill="#cbb6f8"
                fillOpacity="0.22"
              />
              <path
                d="M470 118 C535 84, 630 88, 695 114 C745 86, 825 92, 860 120 L470 120 Z"
                fill="#f28ba8"
                fillOpacity="0.16"
              />
            </g>

            {/* Night Lake Horizon */}
            <rect x="0" y="268" width="900" height="122" fill="#07040c" />

            {/* Shimmering Moonlight Reflections on Water */}
            <g className="animate-water" style={{ transformOrigin: '450px 320px' }}>
              <ellipse cx="450" cy="285" rx="76" ry="5" fill="url(#lakeReflection)" />
              <ellipse cx="450" cy="304" rx="56" ry="4" fill="url(#lakeReflection)" />
              <ellipse cx="450" cy="324" rx="42" ry="3.5" fill="url(#lakeReflection)" />
              <ellipse cx="450" cy="346" rx="28" ry="3" fill="url(#lakeReflection)" />
              <ellipse cx="450" cy="368" rx="16" ry="2.5" fill="url(#lakeReflection)" />
            </g>

            {/* Quiet Cliff / Wooden Pier Silhouette */}
            <path
              d="M270 268 Q 450 248, 630 268 L 650 278 L 250 278 Z"
              fill="#050308"
              stroke="#eec887"
              strokeOpacity="0.24"
              strokeWidth="1"
            />

            {/* Two Silhouettes Sitting Together, Shoulders & Shadows Touching */}
            <g transform="translate(414, 178)">
              {/* Boy Sitting (Left) */}
              <circle cx="20" cy="18" r="10.5" fill="#060409" stroke="#eec887" strokeOpacity="0.45" strokeWidth="1" />
              <path
                d="M8 31 C8 28, 31 28, 32 32 L34 68 L45 78 L42 84 L20 76 L9 74 Z"
                fill="#060409"
                stroke="#eec887"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* Girl Sitting Close Beside Him (Head Gently Tilted Toward Him) */}
              <circle cx="48" cy="23" r="9.8" fill="#060409" stroke="#f28ba8" strokeOpacity="0.5" strokeWidth="1" />
              <path d="M53 18 C61 25, 62 39, 55 48 C51 43, 50 35, 50 27 Z" fill="#060409" />
              <path
                d="M36 35 C36 32, 57 32, 58 36 L61 68 L69 79 L63 84 L41 77 L34 72 Z"
                fill="#060409"
                stroke="#f28ba8"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              {/* Touching Shadows Underneath */}
              <ellipse cx="36" cy="83" rx="34" ry="5" fill="#000000" opacity="0.65" />
            </g>
          </svg>
        </div>

        {/* Exact Poetic Future Lines */}
        <div className="mt-12 max-w-2xl space-y-6 font-display text-2xl leading-relaxed text-[#faf4f6] sm:text-3xl">
          <p className="text-[#e7d6df]">I don&apos;t know exactly what tomorrow holds.</p>
          <p className="text-[#fef3c7]">But I know who I want beside me.</p>
          <p className="space-y-1 text-xl text-[#f28ba8] sm:text-2xl">
            <span className="block">More birthdays.</span>
            <span className="block">More laughter.</span>
            <span className="block">More memories.</span>
            <span className="block">More little fights.</span>
            <span className="block">More happiness.</span>
          </p>
          <p className="pt-2 font-semibold text-[#fef3c7]">
            And hopefully,
            <br />
            a lifetime together.
          </p>
        </div>
      </div>
    </section>
  );
}
