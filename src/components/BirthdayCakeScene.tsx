import { useEffect, useRef, useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
}

export function BirthdayCakeScene() {
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [celebrated, setCelebrated] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number>(0);

  const allBlownOut = litCandles.every((lit) => !lit);

  const triggerConfetti = () => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#eec887', '#f28ba8', '#cbb6f8', '#fef3c7', '#f9a8d4'];
    const pieces: ConfettiPiece[] = Array.from({ length: 130 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 6.5;
      return {
        x: rect.width / 2,
        y: rect.height * 0.44,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 9,
        alpha: 1,
      };
    });

    cancelAnimationFrame(animRef.current);

    const tick = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let active = 0;

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= 0.0065;

        if (p.alpha > 0 && p.y < rect.height + 20) {
          active += 1;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
          ctx.restore();
        }
      }

      if (active > 0) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    };

    animRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  const blowSingleCandle = (index: number) => {
    setLitCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      if (next.every((l) => !l)) {
        window.setTimeout(() => {
          setCelebrated(true);
          setShowWish(true);
          triggerConfetti();
        }, 250);
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    litCandles.forEach((lit, idx) => {
      if (!lit) return;
      window.setTimeout(() => {
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = false;
          return next;
        });
      }, idx * 110);
    });

    window.setTimeout(() => {
      setCelebrated(true);
      setShowWish(true);
      triggerConfetti();
    }, 620);
  };

  const relightCandles = () => {
    setLitCandles([true, true, true, true, true]);
    setShowWish(false);
    setCelebrated(false);
  };

  const candlePositions = [138, 178, 220, 262, 302];

  return (
    <section
      id="celebration"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      {/* Warm Birthday Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(238,200,135,0.12),rgba(130,30,75,0.22)_42%,transparent_75%)]"
      />

      {/* Confetti Canvas */}
      <canvas
        ref={confettiCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Floating Balloons (Left & Right) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-6xl overflow-hidden">
        <svg
          width="74"
          height="140"
          viewBox="0 0 74 140"
          className="animate-balloon absolute top-20 left-[6%] opacity-55 sm:opacity-75"
        >
          <ellipse cx="37" cy="40" rx="28" ry="34" fill="url(#balloonPink)" />
          <path d="M37 74 Q32 98, 40 138" stroke="#eec887" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
          <defs>
            <radialGradient id="balloonPink" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="60%" stopColor="#be185d" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#500724" stopOpacity="0.9" />
            </radialGradient>
          </defs>
        </svg>

        <svg
          width="66"
          height="130"
          viewBox="0 0 66 130"
          className="animate-balloon absolute top-32 right-[7%] opacity-50 sm:opacity-75"
          style={{ animationDelay: '1.6s' }}
        >
          <ellipse cx="33" cy="36" rx="25" ry="30" fill="url(#balloonGold)" />
          <path d="M33 66 Q38 92, 30 128" stroke="#eec887" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
          <defs>
            <radialGradient id="balloonGold" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="65%" stopColor="#d97706" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#451a03" stopOpacity="0.9" />
            </radialGradient>
          </defs>
        </svg>

        <svg
          width="58"
          height="120"
          viewBox="0 0 58 120"
          className="animate-balloon hidden absolute bottom-24 left-[12%] opacity-60 md:block"
          style={{ animationDelay: '2.4s' }}
        >
          <ellipse cx="29" cy="32" rx="22" ry="27" fill="url(#balloonLav)" />
          <path d="M29 59 Q25 84, 31 118" stroke="#cbb6f8" strokeOpacity="0.35" strokeWidth="1.1" fill="none" />
          <defs>
            <radialGradient id="balloonLav" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ede9fe" />
              <stop offset="65%" stopColor="#7c3aed" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#2e1065" stopOpacity="0.88" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/85 uppercase">
          Chapter II · A Celestial Celebration
        </p>

        <h2 className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#fef3c7] sm:text-6xl [text-wrap:balance]">
          HAPPY BIRTHDAY
          <br />
          <span className="bg-gradient-to-r from-[#f9a8d4] via-[#fef3c7] to-[#f28ba8] bg-clip-text text-transparent">
            MY PUCHKU SONA ❤️
          </span>
        </h2>

        <p className="mt-3 font-display text-xl italic text-[#e7d6df] sm:text-2xl">
          Today is all about YOU.
        </p>

        {/* Interactive SVG Birthday Cake */}
        <div className="relative mt-10 w-full max-w-[420px] select-none">
          {/* Celebratory Rising Hearts */}
          {celebrated && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {['22%', '38%', '50%', '64%', '76%'].map((leftPos, idx) => (
                <svg
                  key={idx}
                  width={16 + (idx % 2) * 4}
                  height={16 + (idx % 2) * 4}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="animate-heart-rise absolute top-16 text-[#f28ba8]"
                  style={{ left: leftPos, animationDelay: `${idx * 0.4}s` }}
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ))}
            </div>
          )}

          <svg viewBox="0 0 440 330" className="w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)]">
            <defs>
              <linearGradient id="cakePlate" x1="70" y1="286" x2="370" y2="286" gradientUnits="userSpaceOnUse">
                <stop stopColor="#855a27" />
                <stop offset="0.5" stopColor="#fde68a" />
                <stop offset="1" stopColor="#855a27" />
              </linearGradient>
              <linearGradient id="tierBottom" x1="90" y1="196" x2="350" y2="278" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4c112f" />
                <stop offset="0.5" stopColor="#6f1d45" />
                <stop offset="1" stopColor="#380b21" />
              </linearGradient>
              <linearGradient id="tierTop" x1="125" y1="126" x2="315" y2="196" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6f1d45" />
                <stop offset="0.5" stopColor="#8d295a" />
                <stop offset="1" stopColor="#4c112f" />
              </linearGradient>
              <linearGradient id="goldDrip" x1="125" y1="125" x2="315" y2="170" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fef3c7" />
                <stop offset="0.5" stopColor="#eec887" />
                <stop offset="1" stopColor="#d49b4b" />
              </linearGradient>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Pedestal & Plate */}
            <path d="M196 290 L244 290 L256 314 L184 314 Z" fill="#5e3f1c" />
            <ellipse cx="220" cy="314" rx="56" ry="7" fill="url(#cakePlate)" />
            <ellipse cx="220" cy="284" rx="154" ry="16" fill="url(#cakePlate)" />
            <ellipse cx="220" cy="281" rx="146" ry="12" fill="#210916" />

            {/* Bottom Cake Tier */}
            <path
              d="M92 198 L348 198 L348 274 C348 283, 92 283, 92 274 Z"
              fill="url(#tierBottom)"
            />
            <ellipse cx="220" cy="198" rx="128" ry="14" fill="#8b2b59" />

            {/* Bottom Tier Pearl Trim */}
            {Array.from({ length: 19 }, (_, idx) => (
              <circle
                key={idx}
                cx={102 + idx * 13}
                cy={275 + Math.sin((idx / 18) * Math.PI) * 5}
                r="3.2"
                fill="#fce7f3"
                opacity="0.88"
              />
            ))}

            {/* Top Cake Tier */}
            <path
              d="M126 128 L314 128 L314 195 C314 202, 126 202, 126 195 Z"
              fill="url(#tierTop)"
            />
            <ellipse cx="220" cy="128" rx="94" ry="12" fill="#a83b6e" />

            {/* Champagne Gold Frosting Drip */}
            <path
              d="M126 128 C126 138, 314 138, 314 128 L314 148 C306 158, 297 146, 291 162 C285 174, 275 150, 267 160 C258 170, 250 148, 241 168 C233 180, 224 148, 214 162 C204 174, 195 148, 184 166 C175 178, 165 148, 155 158 C145 168, 136 146, 126 152 Z"
              fill="url(#goldDrip)"
              opacity="0.92"
            />

            {/* Tiny Decorative Hearts on Cake */}
            <path
              d="M220 226 C217 221, 209 221, 209 228 C209 235, 220 242, 220 242 C220 242, 231 235, 231 228 C231 221, 223 221, 220 226 Z"
              fill="#eec887"
            />

            {/* 5 Interactive Candles */}
            {candlePositions.map((cx, idx) => {
              const isLit = litCandles[idx];
              return (
                <g
                  key={idx}
                  role="button"
                  tabIndex={0}
                  aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                  onClick={() => blowSingleCandle(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      blowSingleCandle(idx);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Invisible wider touch area */}
                  <rect x={cx - 18} y="42" width="36" height="90" fill="transparent" />

                  {/* Candle Body */}
                  <rect
                    x={cx - 5.5}
                    y="78"
                    width="11"
                    height="48"
                    rx="3"
                    fill={idx % 2 === 0 ? '#fce7f3' : '#fef3c7'}
                  />
                  {/* Spiral Stripe */}
                  <path
                    d={`M${cx - 5.5} 92 L${cx + 5.5} 86 M${cx - 5.5} 108 L${cx + 5.5} 102`}
                    stroke="#d9468f"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  {/* Wick */}
                  <line x1={cx} y1="78" x2={cx} y2="71" stroke="#3f2b22" strokeWidth="1.8" />

                  {isLit ? (
                    <g>
                      <circle cx={cx} cy="58" r="22" fill="url(#flameGlow)" />
                      <g className="animate-flame" style={{ transformOrigin: `${cx}px 71px` }}>
                        <path
                          d={`M${cx} 45 C${cx + 7} 56, ${cx + 7} 68, ${cx} 71 C${cx - 7} 68, ${cx - 7} 56, ${cx} 45 Z`}
                          fill="#f59e0b"
                        />
                        <path
                          d={`M${cx} 52 C${cx + 3.5} 60, ${cx + 3.5} 68, ${cx} 70 C${cx - 3.5} 68, ${cx - 3.5} 60, ${cx} 52 Z`}
                          fill="#fef9c3"
                        />
                      </g>
                    </g>
                  ) : (
                    <g className="animate-smoke">
                      <path
                        d={`M${cx} 70 Q${cx - 6} 56, ${cx + 3} 44 Q${cx + 8} 34, ${cx - 2} 22`}
                        stroke="#e2d5dc"
                        strokeOpacity="0.55"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Interactive Controls */}
        {!allBlownOut ? (
          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="text-sm text-[#c9b9c2]">
              Close your eyes, make a wish, and tap any candle (or the button below)
            </p>
            <button
              type="button"
              onClick={blowAllCandles}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#eec887]/50 bg-gradient-to-r from-[#4b1831] to-[#2e1022] px-7 py-3 text-sm font-medium tracking-wider text-[#fef3c7] shadow-[0_0_28px_rgba(238,200,135,0.25)] transition-all hover:scale-[1.03] hover:border-[#eec887] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887] active:scale-[0.98]"
            >
              <Flame className="h-4 w-4 text-[#eec887]" />
              <span>Blow Out the Candles</span>
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 max-w-lg rounded-2xl border border-[#eec887]/35 bg-[#1b0b17]/80 px-6 py-6 shadow-[0_16px_50px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-700 ${
              showWish ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <p className="font-display text-2xl font-semibold text-[#fef3c7] sm:text-3xl">
              May Every Wish You Just Made Come True, My Sona ✨
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#e7d6df] sm:text-base">
              You deserve a year filled with gentle mornings, endless laughter, and every bit of happiness your beautiful heart dreams of.
            </p>
            <button
              type="button"
              onClick={relightCandles}
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium text-[#c9b9c2] transition-colors hover:border-[#f28ba8]/45 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Relight Candles</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
