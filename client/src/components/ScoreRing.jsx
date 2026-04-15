/**
 * ScoreRing — animated SVG donut ring showing security score 0–100
 */
export default function ScoreRing({ score = 0 }) {
  const radius      = 52;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  /* Color based on score */
  const color =
    score < 30 ? "#EF4444" :
    score < 50 ? "#F97316" :
    score < 70 ? "#F59E0B" :
    "#22C55E";

  const label =
    score < 30 ? "Critical" :
    score < 50 ? "High Risk" :
    score < 70 ? "Medium" :
    score < 85 ? "Low Risk" :
    "Secure";

  return (
    <div className="relative flex-shrink-0" style={{ width: 130, height: 130 }}>
      <svg width="130" height="130" style={{ transform: "rotate(-90deg)" }}>
        {/* Background track */}
        <circle
          cx="65" cy="65" r={radius}
          fill="none"
          stroke="#1e2d4a"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx="65" cy="65" r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)" }}
        />
        {/* Glow filter */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-3xl font-bold font-mono leading-none"
          style={{ color }}
        >
          {score}
        </span>
        <span className="text-[9px] text-muted tracking-widest mt-1 font-mono">
          SCORE
        </span>
        <span className="text-[10px] font-medium mt-0.5" style={{ color }}>
          {label}
        </span>
      </div>
    </div>
  );
}
