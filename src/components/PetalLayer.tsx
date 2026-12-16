interface PetalLayerProps {
  count?: number;
  variant?: 'rose' | 'gold' | 'mixed';
}

export function PetalLayer({ count = 14, variant = 'rose' }: PetalLayerProps) {
  const petals = Array.from({ length: count }, (_, idx) => {
    const left = `${(idx * 7.3 + (idx % 3) * 4) % 96}%`;
    const delay = `${(idx * 1.1) % 10}s`;
    const duration = `${11 + (idx % 6) * 2.4}s`;
    const scale = 0.7 + (idx % 4) * 0.2;
    const isGold = variant === 'gold' || (variant === 'mixed' && idx % 3 === 0);

    return { id: idx, left, delay, duration, scale, isGold };
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="animate-petal absolute -top-10"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <svg
            width={18 * p.scale}
            height={22 * p.scale}
            viewBox="0 0 24 28"
            fill="none"
            className="opacity-75"
          >
            <path
              d="M12 2C17.5 6.5 22 12.5 20.5 19.5C19.3 24.5 15.4 26.5 12 26C8.6 26.5 4.7 24.5 3.5 19.5C2 12.5 6.5 6.5 12 2Z"
              fill={p.isGold ? 'url(#petalGold)' : 'url(#petalRose)'}
            />
            <defs>
              <linearGradient id="petalRose" x1="4" y1="2" x2="20" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#f9a8d4" stopOpacity="0.9" />
                <stop offset="1" stopColor="#9d174d" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="petalGold" x1="4" y1="2" x2="20" y2="26" gradientUnits="userSpaceOnUse">
                <stop stopColor="#fde68a" stopOpacity="0.9" />
                <stop offset="1" stopColor="#b45309" stopOpacity="0.55" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}
    </div>
  );
}
