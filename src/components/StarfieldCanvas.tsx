import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
}

interface GoldenMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
}

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const starPalette = ['#ffffff', '#fce7f3', '#e9d5ff', '#fde68a'];
    const starCount = Math.min(480, Math.max(220, Math.floor((width * height) / 4200)));

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() < 0.85 ? Math.random() * 1.2 + 0.35 : Math.random() * 1.9 + 1.0,
      alpha: Math.random() * 0.65 + 0.2,
      twinkleSpeed: Math.random() * 0.018 + 0.005,
      phase: Math.random() * Math.PI * 2,
      color: starPalette[Math.floor(Math.random() * starPalette.length)],
    }));

    const moteCount = Math.min(36, Math.max(18, Math.floor(width / 45)));
    const motes: GoldenMote[] = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.26 + 0.08),
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.45 + 0.18,
    }));

    let shootingStar: ShootingStar | null = null;
    let frame = 0;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw twinkling stars
      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(frame * s.twinkleSpeed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw floating golden dust particles
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -10) {
            m.y = height + 10;
            m.x = Math.random() * width;
          }
          if (m.x < -10) m.x = width + 10;
          if (m.x > width + 10) m.x = -10;
        }
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 3);
        grad.addColorStop(0, `rgba(238, 200, 135, ${m.alpha})`);
        grad.addColorStop(1, 'rgba(238, 200, 135, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional gentle shooting star
      if (!prefersReducedMotion) {
        if (!shootingStar && Math.random() < 0.0045) {
          shootingStar = {
            x: Math.random() * width * 0.75,
            y: Math.random() * height * 0.35,
            vx: 7 + Math.random() * 4,
            vy: 3 + Math.random() * 2,
            length: 75 + Math.random() * 45,
            alpha: 0.85,
          };
        }
        if (shootingStar) {
          const tailX = shootingStar.x - shootingStar.vx * (shootingStar.length / 10);
          const tailY = shootingStar.y - shootingStar.vy * (shootingStar.length / 10);
          const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 240, 245, ${shootingStar.alpha})`);
          grad.addColorStop(1, 'rgba(255, 240, 245, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.alpha -= 0.018;
          if (shootingStar.alpha <= 0) {
            shootingStar = null;
          }
        }
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    render();

    const handleResize = () => {
      setSize();
      if (prefersReducedMotion) {
        render();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
