interface Hero3DFallbackProps {
  reason?: 'unsupported' | 'context-lost' | 'user-toggle';
}

export default function Hero3DFallback({ reason = 'unsupported' }: Hero3DFallbackProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      data-testid="webgl-fallback"
      aria-label="Interactive geometric fallback visual"
    >
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full opacity-55 blur-3xl lg:h-[540px] lg:w-[540px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(34,211,238,0.22) 0%, rgba(129,140,248,0.16) 45%, rgba(4,6,13,0) 72%)',
        }}
      />

      {/* Sculpted CSS/SVG 3D orbital core positioned to balance split hero layout */}
      <div className="relative flex h-[320px] w-[320px] items-center justify-center md:ml-auto md:mr-[10%] md:h-[420px] md:w-[420px]">
        {/* Outer Indigo Gyro Ring */}
        <div
          className="animate-orbit-ccw absolute inset-2 rounded-full border border-indigo-400/45 shadow-[0_0_24px_rgba(129,140,248,0.25)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-indigo-300 shadow-[0_0_12px_#818cf8]" />
        </div>

        {/* Inner Cyan Gyro Ring */}
        <div
          className="animate-orbit-cw absolute inset-10 rounded-full border border-cyan-400/55 shadow-[0_0_26px_rgba(34,211,238,0.3)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
        </div>

        {/* Geodesic SVG Core */}
        <svg
          viewBox="0 0 200 200"
          className="animate-spin-slow h-44 w-44 drop-shadow-[0_0_28px_rgba(34,211,238,0.35)] md:h-52 md:w-52"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fallbackCoreGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="55%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <polygon
            points="100,18 172,58 172,142 100,182 28,142 28,58"
            fill="rgba(15,23,42,0.72)"
            stroke="url(#fallbackCoreGrad)"
            strokeWidth="2"
          />
          <polygon
            points="100,40 152,70 152,130 100,160 48,130 48,70"
            fill="rgba(34,211,238,0.08)"
            stroke="#818cf8"
            strokeWidth="1.5"
          />
          <line x1="100" y1="18" x2="100" y2="182" stroke="rgba(34,211,238,0.35)" strokeWidth="1" />
          <line x1="28" y1="58" x2="172" y2="142" stroke="rgba(129,140,248,0.35)" strokeWidth="1" />
          <line x1="172" y1="58" x2="28" y2="142" stroke="rgba(168,85,247,0.35)" strokeWidth="1" />
          <circle cx="100" cy="100" r="14" fill="#22d3ee" opacity="0.85" />
        </svg>

        <span className="sr-only">
          {reason === 'context-lost'
            ? 'WebGL context paused; displaying SVG geometric core fallback.'
            : 'Displaying lightweight geometric core fallback.'}
        </span>
      </div>
    </div>
  );
}
