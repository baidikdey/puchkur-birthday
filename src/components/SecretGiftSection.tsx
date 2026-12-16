import { useEffect, useRef, useState } from 'react';
import { Gift, Heart } from 'lucide-react';
import { PetalLayer } from './PetalLayer';

interface GoldParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export function SecretGiftSection() {
  const [opened, setOpened] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number>(0);

  const launchGoldBurst = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = ['#fef08a', '#eec887', '#f28ba8', '#fde68a', '#ffffff'];
    const particles: GoldParticle[] = Array.from({ length: 105 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 5.8;
      return {
        x: rect.width / 2,
        y: rect.height * 0.48,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 2 + Math.random() * 4,
        alpha: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    cancelAnimationFrame(animRef.current);

    const tick = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.alpha -= 0.0085;

        if (p.alpha > 0) {
          alive += 1;
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (alive > 0) {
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

  const handleOpenGift = () => {
    if (opened) return;
    setOpened(true);
    launchGoldBurst();
  };

  return (
    <section
      id="secret-gift"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Rose Petals Cascade Upon Opening */}
      {opened && <PetalLayer count={20} variant="mixed" />}

      {/* Gold Particle Explosion Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(238,200,135,0.14),rgba(130,30,75,0.16)_42%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/80 uppercase">
          Chapter VII · The Secret Gift
        </p>

        <h2 className="mt-4 font-display text-3xl font-semibold leading-snug text-[#faf4f6] sm:text-5xl [text-wrap:balance]">
          Wait... My Sona.
          <br />
          <span className="text-[#f28ba8]">I have one last surprise for you.</span>
        </h2>

        {/* Interactive Mysterious Glowing Gift Box */}
        <button
          type="button"
          onClick={handleOpenGift}
          aria-label={opened ? 'Gift box opened' : 'Open your secret gift box'}
          className="group relative mt-12 flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#eec887]"
        >
          {/* Rising Glowing Heart When Opened */}
          <div
            className={`pointer-events-none mb-2 transition-all duration-1000 ${
              opened ? '-translate-y-4 scale-110 opacity-100' : 'translate-y-10 scale-50 opacity-0'
            }`}
          >
            <Heart className="animate-heart-pulse h-16 w-16 fill-[#f28ba8] text-[#fef3c7] drop-shadow-[0_0_24px_rgba(242,139,168,0.85)]" />
          </div>

          {/* Gift Box SVG */}
          <div
            className={`relative transition-transform duration-500 ${
              opened ? 'scale-100' : 'animate-float-slow group-hover:scale-105'
            }`}
          >
            <svg viewBox="0 0 240 210" className="h-48 w-56 drop-shadow-[0_20px_55px_rgba(238,200,135,0.28)]">
              <defs>
                <linearGradient id="giftBoxBody" x1="40" y1="84" x2="200" y2="188" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6f1d45" />
                  <stop offset="1" stopColor="#2e0a1d" />
                </linearGradient>
                <linearGradient id="giftRibbon" x1="100" y1="60" x2="140" y2="188" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fef3c7" />
                  <stop offset="0.5" stopColor="#eec887" />
                  <stop offset="1" stopColor="#b45309" />
                </linearGradient>
                <radialGradient id="giftRay" cx="50%" cy="100%" r="70%">
                  <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Golden Light Beam Emerging Inside */}
              {opened && (
                <polygon points="55,88 185,88 215,12 25,12" fill="url(#giftRay)" opacity="0.65" />
              )}

              {/* Box Base */}
              <rect
                x="44"
                y="88"
                width="152"
                height="102"
                rx="10"
                fill="url(#giftBoxBody)"
                stroke="#eec887"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              {/* Vertical Ribbon */}
              <rect x="108" y="88" width="24" height="102" fill="url(#giftRibbon)" />

              {/* Animated Lid */}
              <g
                style={{
                  transform: opened ? 'translateY(-36px) rotate(-14deg)' : 'translateY(0px) rotate(0deg)',
                  transformOrigin: '44px 72px',
                  transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <rect
                  x="34"
                  y="62"
                  width="172"
                  height="30"
                  rx="8"
                  fill="#852252"
                  stroke="#eec887"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <rect x="108" y="62" width="24" height="30" fill="url(#giftRibbon)" />
                {/* Bow */}
                <path
                  d="M120 62 C98 34, 72 44, 88 62 Z"
                  fill="url(#giftRibbon)"
                />
                <path
                  d="M120 62 C142 34, 168 44, 152 62 Z"
                  fill="url(#giftRibbon)"
                />
                <circle cx="120" cy="61" r="7" fill="#fef3c7" />
              </g>
            </svg>
          </div>

          {!opened && (
            <span className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#eec887]/50 bg-[#2a0e1d]/85 px-7 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#fef3c7] shadow-[0_0_25px_rgba(238,200,135,0.22)] transition-colors group-hover:border-[#eec887]">
              <Gift className="h-4 w-4 text-[#eec887]" />
              <span>TAP TO OPEN YOUR GIFT</span>
            </span>
          )}
        </button>

        {/* Revealed Message */}
        {opened && (
          <div className="mt-8 max-w-lg rounded-3xl border border-[#eec887]/40 bg-[#1a0a16]/85 px-7 py-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-md animate-[fadeIn_0.9s_ease-out]">
            <p className="font-display text-2xl font-semibold leading-relaxed text-[#fef3c7] sm:text-3xl">
              You deserve all the happiness
              <br />
              this universe can offer.
            </p>
            <p className="mt-4 font-display text-xl italic text-[#f28ba8] sm:text-2xl">
              And I will always wish
              <br />
              to see you smiling.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
