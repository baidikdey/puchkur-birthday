import { useEffect, useRef, useState } from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { PetalLayer } from './PetalLayer';
import { romanticAudio } from '../utils/romanticAudio';

interface RoseNode {
  x: number;
  y: number;
  radius: number;
  paletteIndex: number;
  glowPhase: number;
  glowSpeed: number;
  revealThreshold: number;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

interface WaterfallParticle {
  x: number;
  y: number;
  vy: number;
  length: number;
  alpha: number;
  streamIndex: number;
}

interface BurstSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

type GardenStage = 'mysterious' | 'blooming' | 'bloomed' | 'kept';

const OUTER_PETALS = [
  { angle: -68, scale: 1.02, delay: 0 },
  { angle: 68, scale: 1.02, delay: 140 },
  { angle: -44, scale: 1.0, delay: 280 },
  { angle: 44, scale: 1.0, delay: 420 },
];

const MID_PETALS = [
  { angle: -32, scale: 0.92, delay: 580 },
  { angle: 32, scale: 0.92, delay: 720 },
  { angle: -18, scale: 0.88, delay: 860 },
  { angle: 18, scale: 0.88, delay: 1000 },
];

const INNER_PETALS = [
  { angle: -10, scale: 0.78, delay: 1140 },
  { angle: 10, scale: 0.78, delay: 1260 },
];

export function EternalRoseGarden() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [inView, setInView] = useState(false);
  const [stage, setStage] = useState<GardenStage>('mysterious');
  const [gardenGlowProgress, setGardenGlowProgress] = useState(0);

  const stageRef = useRef<GardenStage>('mysterious');
  const glowRef = useRef(0);
  const sparksRef = useRef<BurstSpark[]>([]);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  // Observe when section enters viewport so roses gradually illuminate
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gradually illuminate hundreds of roses once in view
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / 2800);
      glowRef.current = progress;
      setGardenGlowProgress(progress);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  // Rich canvas garden: hundreds of burgundy/crimson/pink/gold roses, fireflies, particle waterfalls, golden sparks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = 0;

    const rosePalettes = [
      { outer: '#4a081e', mid: '#7c1134', core: '#be185d' }, // deep burgundy
      { outer: '#6b0a22', mid: '#b91c1c', core: '#fb7185' }, // crimson
      { outer: '#831843', mid: '#db2777', core: '#fbcfe8' }, // rose pink
      { outer: '#78350f', mid: '#d97706', core: '#fef08a' }, // golden
    ];

    let roses: RoseNode[] = [];
    let fireflies: Firefly[] = [];
    let waterfallParticles: WaterfallParticle[] = [];

    const buildScene = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || 760;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Generate ~260 roses arranged across layered rolling garden terraces
      const count = width < 640 ? 170 : 280;
      roses = Array.from({ length: count }, (_, idx) => {
        const yNorm = Math.pow(Math.random(), 0.72); // denser near bottom foreground
        const y = height * 0.44 + yNorm * (height * 0.54);
        const x = Math.random() * width;
        const radius = 5 + yNorm * 11 + Math.random() * 4;
        const paletteRoll = Math.random();
        const paletteIndex =
          paletteRoll < 0.34 ? 0 : paletteRoll < 0.64 ? 1 : paletteRoll < 0.9 ? 2 : 3;

        return {
          x,
          y,
          radius,
          paletteIndex,
          glowPhase: Math.random() * Math.PI * 2,
          glowSpeed: 0.015 + Math.random() * 0.02,
          revealThreshold: (idx / count) * 0.9,
        };
      }).sort((a, b) => a.y - b.y);

      const fireflyCount = width < 640 ? 28 : 48;
      fireflies = Array.from({ length: fireflyCount }, () => ({
        x: Math.random() * width,
        y: height * 0.2 + Math.random() * (height * 0.75),
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35,
        size: 1.5 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
      }));

      // Twin gentle particle waterfalls on left & right terraces
      const streamCount = 96;
      waterfallParticles = Array.from({ length: streamCount }, (_, idx) => {
        const streamIndex = idx % 2;
        const baseX = streamIndex === 0 ? width * 0.14 : width * 0.86;
        return {
          x: baseX + (Math.random() - 0.5) * (width < 640 ? 22 : 42),
          y: height * 0.25 + Math.random() * (height * 0.55),
          vy: 0.7 + Math.random() * 1.1,
          length: 6 + Math.random() * 10,
          alpha: 0.18 + Math.random() * 0.38,
          streamIndex,
        };
      });
    };

    buildScene();

    let frame = 0;

    const drawRosette = (
      x: number,
      y: number,
      r: number,
      paletteIdx: number,
      luminance: number
    ) => {
      const pal = rosePalettes[paletteIdx];
      ctx.save();
      ctx.translate(x, y);

      // Soft ambient halo when illuminated
      if (luminance > 0.15) {
        const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.1);
        halo.addColorStop(0, `${pal.core}55`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = luminance * 0.65;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, r * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer petals
      ctx.globalAlpha = 0.28 + luminance * 0.7;
      ctx.fillStyle = pal.outer;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();

      // Middle sculpted petal whorl
      ctx.fillStyle = pal.mid;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + 0.3;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * r * 0.26, Math.sin(a) * r * 0.26, r * 0.56, 0, Math.PI * 2);
        ctx.fill();
      }

      // Luminous inner bud
      ctx.fillStyle = pal.core;
      ctx.globalAlpha = 0.22 + luminance * 0.75;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const currentStage = stageRef.current;
      const isParadise = currentStage === 'blooming' || currentStage === 'bloomed' || currentStage === 'kept';
      const baseReveal = glowRef.current;

      // 1. Particle Waterfalls
      for (const wp of waterfallParticles) {
        if (!prefersReducedMotion) {
          wp.y += wp.vy * (isParadise ? 1.35 : 1);
          if (wp.y > height * 0.85) {
            const baseX = wp.streamIndex === 0 ? width * 0.14 : width * 0.86;
            wp.y = height * 0.24;
            wp.x = baseX + (Math.random() - 0.5) * (width < 640 ? 22 : 42);
          }
        }
        const grad = ctx.createLinearGradient(wp.x, wp.y - wp.length, wp.x, wp.y);
        grad.addColorStop(0, 'rgba(238, 200, 135, 0)');
        grad.addColorStop(
          1,
          isParadise
            ? `rgba(253, 230, 138, ${wp.alpha * 1.4})`
            : `rgba(203, 182, 248, ${wp.alpha})`
        );
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(wp.x, wp.y - wp.length);
        ctx.lineTo(wp.x, wp.y);
        ctx.stroke();
      }

      // 2. Rolling misty garden ground silhouette
      const hillGrad = ctx.createLinearGradient(0, height * 0.42, 0, height);
      hillGrad.addColorStop(0, 'rgba(14, 6, 18, 0.2)');
      hillGrad.addColorStop(0.5, isParadise ? 'rgba(65, 14, 38, 0.55)' : 'rgba(16, 6, 14, 0.72)');
      hillGrad.addColorStop(1, 'rgba(6, 4, 10, 0.98)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = hillGrad;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.48);
      ctx.quadraticCurveTo(width * 0.5, height * 0.39, width, height * 0.48);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // 3. Hundreds of glowing roses
      for (const rose of roses) {
        const revealed = baseReveal > rose.revealThreshold ? Math.min(1, (baseReveal - rose.revealThreshold) * 3.5) : 0;
        const pulse = prefersReducedMotion
          ? 1
          : 0.78 + 0.22 * Math.sin(frame * rose.glowSpeed + rose.glowPhase);
        const lum = revealed * (isParadise ? 1 : 0.62) * pulse;
        drawRosette(rose.x, rose.y, rose.radius, rose.paletteIndex, lum);
      }

      // 4. Floating Fireflies
      for (const f of fireflies) {
        if (!prefersReducedMotion) {
          f.x += f.vx + Math.sin(frame * 0.02 + f.phase) * 0.18;
          f.y += f.vy + Math.cos(frame * 0.018 + f.phase) * 0.14;
          if (f.x < 0) f.x = width;
          if (f.x > width) f.x = 0;
          if (f.y < height * 0.16) f.y = height * 0.92;
          if (f.y > height * 0.96) f.y = height * 0.2;
        }
        const glow = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.03 + f.phase));
        const r = f.size * (isParadise ? 4.2 : 3.2);
        const fg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        fg.addColorStop(0, `rgba(254, 240, 138, ${glow})`);
        fg.addColorStop(0.45, `rgba(238, 200, 135, ${glow * 0.45})`);
        fg.addColorStop(1, 'rgba(238, 200, 135, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Golden Magical Burst Sparks (when touching / keeping the eternal rose)
      if (sparksRef.current.length > 0) {
        const nextSparks: BurstSpark[] = [];
        for (const s of sparksRef.current) {
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.985;
          s.vy = s.vy * 0.985 + 0.025;
          s.alpha -= 0.0085;
          if (s.alpha > 0) {
            nextSparks.push(s);
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        sparksRef.current = nextSparks;
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    const handleResize = () => {
      buildScene();
      if (prefersReducedMotion) render();
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const spawnGoldenSparks = (count: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height * 0.5;
    const palette = ['#fef08a', '#eec887', '#f9a8d4', '#fde68a', '#ffffff'];

    const added: BurstSpark[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5.8;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 1.5 + Math.random() * 3.5,
        alpha: 1,
        color: palette[Math.floor(Math.random() * palette.length)],
      };
    });

    sparksRef.current = [...sparksRef.current, ...added];
  };

  const handleTouchRose = () => {
    if (stage !== 'mysterious') return;
    setStage('blooming');
    spawnGoldenSparks(125);
    romanticAudio.playBloomChime();

    window.setTimeout(() => {
      setStage('bloomed');
    }, 1650);
  };

  const handleKeepRose = () => {
    setStage('kept');
    spawnGoldenSparks(90);
    romanticAudio.playBloomChime();
  };

  const handleReplay = () => {
    setStage('mysterious');
  };

  const isOpen = stage === 'blooming' || stage === 'bloomed' || stage === 'kept';
  const isFullParadise = stage === 'bloomed' || stage === 'kept';

  return (
    <section
      id="rose-garden"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Dynamic Paradise Lighting Transformation */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-[1800ms] ${
          isOpen
            ? 'bg-[radial-gradient(circle_at_50%_46%,rgba(253,230,138,0.22),rgba(190,24,93,0.28)_44%,rgba(8,4,12,0.92)_82%)]'
            : 'bg-[radial-gradient(circle_at_50%_44%,rgba(238,200,135,0.08),rgba(48,14,34,0.22)_42%,rgba(6,5,10,0.96)_80%)]'
        }`}
      />

      {/* Interactive Canvas: Hundreds of Roses, Waterfalls, Fireflies & Golden Sparks */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* Gentle Wind-Driven Floating Rose Petals (Multiplies dramatically when rose blooms) */}
      <PetalLayer count={isOpen ? 28 : 8} variant={isOpen ? 'mixed' : 'rose'} />

      {/* Soft Moon & Distant Silhouettes Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 flex w-full max-w-4xl flex-col items-center"
      >
        <div className="flex w-full items-center justify-between px-4 opacity-80">
          <div className="h-14 w-14 rounded-full bg-[#fef3c7]/90 shadow-[0_0_45px_14px_rgba(253,230,138,0.24)] sm:h-18 sm:w-18" />

          {/* Two Distant Silhouettes Standing in the Moonlit Garden */}
          <svg viewBox="0 0 120 74" className="h-16 w-28 opacity-75 sm:h-20 sm:w-32" fill="none">
            <circle cx="48" cy="18" r="5.5" fill="#08040b" stroke="#eec887" strokeOpacity="0.4" strokeWidth="0.7" />
            <path
              d="M41 25 C41 24, 55 24, 55 25 L56 46 L53 47 L52 68 L48 68 L48 51 L46 68 L42 68 L42 46 Z"
              fill="#08040b"
              stroke="#eec887"
              strokeOpacity="0.28"
              strokeWidth="0.7"
            />
            <circle cx="69" cy="21" r="5.2" fill="#08040b" stroke="#f28ba8" strokeOpacity="0.45" strokeWidth="0.7" />
            <path
              d="M63 27 C63 26, 75 26, 75 28 L79 53 L73 53 L72 68 L69 68 L69 53 L66 68 L63 68 L63 53 L59 53 Z"
              fill="#08040b"
              stroke="#f28ba8"
              strokeOpacity="0.32"
              strokeWidth="0.7"
            />
            <path d="M55 38 Q 60 42, 64 38" stroke="#f28ba8" strokeOpacity="0.55" strokeWidth="1.3" />
          </svg>
        </div>
      </div>

      {/* Main Content Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-[#eec887]/90 uppercase">
          🌹 The Eternal Rose Garden
        </p>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-wide text-[#fef3c7] sm:text-5xl [text-wrap:balance]">
          &ldquo;A thousand roses, but only one blooms for you.&rdquo;
        </h2>

        <p
          className={`mt-4 max-w-xl font-display text-xl italic leading-relaxed text-[#f28ba8] transition-all duration-1000 sm:text-2xl ${
            gardenGlowProgress > 0.25 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          Among billions of flowers in this universe,
          <br />
          there is one person who makes my world bloom.
        </p>

        {/* Central Interactive SVG Eternal Golden Rose */}
        <div className="relative mt-8 flex flex-col items-center">
          {/* Radiant Halo behind the Golden Rose */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-[1600ms] ${
              isOpen
                ? 'h-72 w-72 bg-[radial-gradient(circle,rgba(254,240,138,0.36),rgba(242,139,168,0.22)_50%,transparent_75%)] opacity-100 sm:h-88 sm:w-88'
                : 'h-48 w-48 bg-[radial-gradient(circle,rgba(238,200,135,0.22),transparent_70%)] opacity-80'
            }`}
          />

          <button
            type="button"
            onClick={handleTouchRose}
            disabled={stage !== 'mysterious'}
            aria-label={isOpen ? 'The Eternal Golden Rose has bloomed' : 'Touch the Eternal Golden Rose'}
            className={`group relative flex items-center justify-center rounded-full p-2 transition-transform duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eec887] ${
              stage === 'mysterious' ? 'cursor-pointer hover:scale-[1.03]' : 'cursor-default'
            }`}
          >
            <svg
              viewBox="0 0 320 340"
              className="h-64 w-64 drop-shadow-[0_18px_45px_rgba(238,200,135,0.3)] sm:h-80 sm:w-80"
              fill="none"
            >
              <defs>
                <linearGradient id="goldPetalOuter" x1="160" y1="60" x2="160" y2="210" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fef9c3" />
                  <stop offset="0.45" stopColor="#eec887" />
                  <stop offset="1" stopColor="#92400e" />
                </linearGradient>
                <linearGradient id="goldPetalMid" x1="160" y1="70" x2="160" y2="195" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fffbeb" />
                  <stop offset="0.5" stopColor="#f59e0b" />
                  <stop offset="1" stopColor="#78350f" />
                </linearGradient>
                <linearGradient id="goldPetalInner" x1="160" y1="82" x2="160" y2="180" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fef3c7" />
                  <stop offset="0.55" stopColor="#fbbf24" />
                  <stop offset="1" stopColor="#b45309" />
                </linearGradient>
                <linearGradient id="roseStem" x1="160" y1="185" x2="160" y2="330" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4d7c0f" />
                  <stop offset="1" stopColor="#14532d" />
                </linearGradient>
                <linearGradient id="roseLeaf" x1="120" y1="220" x2="200" y2="270" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#65a30d" />
                  <stop offset="1" stopColor="#166534" />
                </linearGradient>
                <radialGradient id="heartCenterGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#f43f5e" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Stem & Sculpted Leaves */}
              <path
                d="M160 185 Q 156 250, 162 326"
                stroke="url(#roseStem)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Thorns */}
              <path d="M158 228 L149 224 L158 234 Z" fill="#3f6212" />
              <path d="M160 272 L170 268 L161 278 Z" fill="#3f6212" />

              {/* Left Leaf */}
              <path
                d="M158 248 C132 230, 102 238, 96 258 C118 266, 144 264, 158 254 Z"
                fill="url(#roseLeaf)"
                stroke="#eec887"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              {/* Right Leaf */}
              <path
                d="M161 266 C188 248, 218 256, 224 276 C202 284, 176 282, 161 272 Z"
                fill="url(#roseLeaf)"
                stroke="#eec887"
                strokeOpacity="0.32"
                strokeWidth="1"
              />

              {/* Green Calyx Sepals */}
              <path
                d="M160 188 C142 184, 126 196, 118 206 C135 204, 148 198, 160 194 C172 198, 185 204, 202 206 C194 196, 178 184, 160 188 Z"
                fill="#365314"
              />

              {/* Outer Layer of Golden Petals (Unfold wide one by one) */}
              {OUTER_PETALS.map((petal, idx) => (
                <g
                  key={`outer-${idx}`}
                  style={{
                    transformOrigin: '160px 182px',
                    transform: isOpen
                      ? `rotate(${petal.angle}deg) scale(${petal.scale}) translateY(-8px)`
                      : `rotate(${petal.angle * 0.18}deg) scale(0.84)`,
                    transition: `transform 1.15s cubic-bezier(0.22, 1, 0.36, 1) ${petal.delay}ms`,
                  }}
                >
                  <path
                    d="M160 184 C118 168, 106 108, 134 74 C150 56, 170 56, 186 74 C214 108, 202 168, 160 184 Z"
                    fill="url(#goldPetalOuter)"
                    stroke="#fef9c3"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                </g>
              ))}

              {/* Middle Layer of Golden Petals */}
              {MID_PETALS.map((petal, idx) => (
                <g
                  key={`mid-${idx}`}
                  style={{
                    transformOrigin: '160px 180px',
                    transform: isOpen
                      ? `rotate(${petal.angle}deg) scale(${petal.scale}) translateY(-5px)`
                      : `rotate(${petal.angle * 0.14}deg) scale(0.76)`,
                    transition: `transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${petal.delay}ms`,
                  }}
                >
                  <path
                    d="M160 180 C126 164, 118 112, 140 82 C152 68, 168 68, 180 82 C202 112, 194 164, 160 180 Z"
                    fill="url(#goldPetalMid)"
                    stroke="#fef3c7"
                    strokeOpacity="0.6"
                    strokeWidth="1.1"
                  />
                </g>
              ))}

              {/* Inner Layer of Golden Petals */}
              {INNER_PETALS.map((petal, idx) => (
                <g
                  key={`inner-${idx}`}
                  style={{
                    transformOrigin: '160px 176px',
                    transform: isOpen
                      ? `rotate(${petal.angle}deg) scale(${petal.scale})`
                      : `rotate(${petal.angle * 0.1}deg) scale(0.7)`,
                    transition: `transform 1.0s cubic-bezier(0.22, 1, 0.36, 1) ${petal.delay}ms`,
                  }}
                >
                  <path
                    d="M160 176 C136 162, 130 120, 145 94 C154 82, 166 82, 175 94 C190 120, 184 162, 160 176 Z"
                    fill="url(#goldPetalInner)"
                    stroke="#fffbeb"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                  />
                </g>
              ))}

              {/* Closed Bud Core Overlay (Fades as petals bloom open) */}
              <path
                d="M160 178 C140 162, 138 118, 152 94 C157 86, 163 86, 168 94 C182 118, 180 162, 160 178 Z"
                fill="url(#goldPetalInner)"
                stroke="#fef9c3"
                strokeWidth="1.2"
                style={{
                  opacity: isOpen ? 0 : 0.95,
                  transition: 'opacity 0.9s ease 0.4s',
                }}
              />

              {/* Glowing Heart Inside the Center of the Bloomed Rose */}
              <g
                style={{
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'scale(1)' : 'scale(0.3)',
                  transformOrigin: '160px 136px',
                  transition: 'opacity 1s ease 1.05s, transform 1s cubic-bezier(0.22, 1, 0.36, 1) 1.05s',
                }}
              >
                <circle cx="160" cy="136" r="34" fill="url(#heartCenterGlow)" />
                <g className="animate-heart-pulse" style={{ transformOrigin: '160px 136px' }}>
                  <path
                    d="M160 151 C160 151, 141 139, 141 127 C141 120.5, 146 116, 152 116 C155.8 116, 158.6 118, 160 120.5 C161.4 118, 164.2 116, 168 116 C174 116, 179 120.5, 179 127 C179 139, 160 151, 160 151 Z"
                    fill="#f43f5e"
                    stroke="#fef3c7"
                    strokeWidth="1.4"
                  />
                </g>
              </g>
            </svg>
          </button>

          {/* Touch Button */}
          {stage === 'mysterious' && (
            <button
              type="button"
              onClick={handleTouchRose}
              className="mt-4 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#eec887]/65 bg-gradient-to-r from-[#4b1831]/90 via-[#6b1b42]/95 to-[#4b1831]/90 px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#fef3c7] shadow-[0_0_32px_rgba(238,200,135,0.35)] transition-all hover:scale-[1.03] hover:border-[#fef3c7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#eec887] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 text-[#eec887]" />
              <span>TOUCH THE ETERNAL ROSE 🌹</span>
            </button>
          )}
        </div>

        {/* Bloomed Poetry & Final Interactive Promise */}
        {isFullParadise && (
          <div className="mt-10 flex w-full max-w-2xl flex-col items-center animate-[fadeIn_1s_ease-out]">
            <div className="rounded-3xl border border-[#eec887]/40 bg-[#170815]/82 px-6 py-8 shadow-[0_24px_75px_rgba(0,0,0,0.72),0_0_45px_rgba(242,139,168,0.16)] backdrop-blur-md sm:px-10">
              <div className="space-y-5 font-display text-xl leading-relaxed text-[#faf4f6] sm:text-2xl">
                <p>
                  I could give you a thousand roses,
                  <br />
                  but none would ever be as special as you.
                </p>
                <p className="text-[#e7d6df]">
                  Flowers may fade,
                  <br />
                  seasons may change,
                  <br />
                  but my love for you will keep blooming.
                </p>
                <p className="font-semibold text-[#fef3c7]">
                  This rose is special because
                  <br />
                  <span className="text-[#f28ba8]">it blooms only for YOU, Ruhi.</span>
                </p>
              </div>

              {stage === 'bloomed' ? (
                <button
                  type="button"
                  onClick={handleKeepRose}
                  className="mt-8 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#f28ba8]/60 bg-gradient-to-r from-[#831843] to-[#be185d] px-8 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#fef3c7] shadow-[0_0_30px_rgba(242,139,168,0.4)] transition-all hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f28ba8] active:scale-[0.98]"
                >
                  <Heart className="h-4 w-4 fill-[#fef3c7]" />
                  <span>KEEP THIS ROSE FOREVER ❤️</span>
                </button>
              ) : (
                <div className="mt-8 border-t border-[#eec887]/25 pt-6 animate-[fadeIn_0.8s_ease-out]">
                  <p className="font-display text-2xl font-semibold italic text-[#fef3c7] sm:text-3xl">
                    &ldquo;A little rose from my heart,
                    <br />
                    for the girl who makes my world beautiful.&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-medium text-[#c9b9c2] transition-colors hover:border-[#eec887]/50 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Watch It Bloom Again</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
