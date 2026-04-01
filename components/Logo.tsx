import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 36 }) => {
  const bezierTiming = "cubic-bezier(0.34, 1.56, 0.64, 1)";

  return (
    <div className={`flex items-center gap-5 ${className} group cursor-pointer relative`}>
      <div className="relative">
        {/* Advanced Glow Background */}
        <div
          className="absolute inset-0 bg-brand-accent/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-1000 scale-150 pointer-events-none"
        />

        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 transition-all duration-700 ${bezierTiming} group-hover:rotate-[15deg] group-hover:scale-110`}
        >
          {/* Hexagonal Orbital Path */}
          <path
            d="M50 8L86.3 29V71L50 92L13.7 71V29L50 8Z"
            className="stroke-brand-navy opacity-10 group-hover:opacity-30 transition-opacity duration-700"
            strokeWidth="0.5"
            strokeDasharray="4 2"
          />

          {/* Circular Data Flow Path */}
          <circle
            cx="50" cy="50" r="44"
            stroke="url(#dataGradient)"
            strokeWidth="1.5"
            className="opacity-20 group-hover:opacity-60 transition-opacity duration-700"
          />

          {/* Moving Data Particles */}
          <circle r="2" className="fill-brand-accent">
            <animateMotion
              dur="4s"
              repeatCount="indefinite"
              path="M50 6 A44 44 0 1 1 49.9 6"
            />
          </circle>
          <circle r="1.5" className="fill-brand-navy">
            <animateMotion
              dur="3s"
              begin="1s"
              repeatCount="indefinite"
              path="M50 6 A44 44 0 1 1 49.9 6"
            />
          </circle>

          {/* Main Logo Body - Layered 'D' */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#001A33" />
              <stop offset="100%" stopColor="#00F2FF" />
            </linearGradient>
            <linearGradient id="dataGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#00F2FF" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <filter id="coreGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Inner Structure - Circuit Traces */}
          <path
            d="M35 35H55M35 50H65M35 65H55"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-brand-navy/10 group-hover:text-brand-accent/20 transition-colors duration-500"
          />

          {/* Layer 1: Base Stroke */}
          <path
            d="M30 20V80C30 80 85 80 85 50C85 20 30 20 30 20Z"
            stroke="url(#logoGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-20 translate-x-1 translate-y-1"
          />

          {/* Layer 2: Main Stroke */}
          <path
            d="M30 20V80C30 80 85 80 85 50C85 20 30 20 30 20Z"
            stroke="url(#logoGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="drop-shadow-sm"
          />

          {/* Intelligence Core - Multi-layered */}
          <circle
            cx="50"
            cy="50"
            r="12"
            className="fill-brand-navy/10"
          />
          <circle
            cx="50"
            cy="50"
            r="8"
            className="fill-brand-accent"
            filter="url(#coreGlow)"
          >
            <animate
              attributeName="r"
              values="7;9;7"
              dur="3s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Connection Vertices */}
          {[
            { cx: 30, cy: 20 }, { cx: 30, cy: 80 }, { cx: 85, cy: 50 }
          ].map((v, i) => (
            <circle
              key={i}
              cx={v.cx}
              cy={v.cy}
              r="3.5"
              className="fill-white stroke-brand-navy transition-all duration-500 group-hover:stroke-brand-accent"
              strokeWidth="2"
            />
          ))}
        </svg>
      </div>

      <div
        className="flex flex-col -space-y-1"
        style={{ transition: `all 0.6s ${bezierTiming}` }}
      >
        <div className="flex items-baseline gap-0.5">
          <span
            className="font-display font-black tracking-tighter text-brand-navy text-3xl transition-all duration-700 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-navy group-hover:to-brand-accent"
          >
            DeDa
          </span>
          <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        </div>
        <span
          className="text-[8px] font-bold tracking-[0.5em] text-brand-navy/50 uppercase pl-0.5 transition-all duration-700 group-hover:text-brand-accent group-hover:tracking-[0.65em] group-hover:translate-x-1"
        >
          Technologies
        </span>
      </div>
    </div>
  );
};

export default Logo;