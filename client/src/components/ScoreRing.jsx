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
    score < 30 ? "#b91c1c" :
    score < 50 ? "#c2410c" :
    score < 70 ? "#b45309" :
    "#15803d";

  const label =
    score < 30 ? "Critical" :
    score < 50 ? "High Risk" :
    score < 70 ? "Medium" :
    score < 85 ? "Low Risk" :
    "Secure";

  return (
    <div className="relative flex-shrink-0 rounded-[28px] border border-black/10 bg-white p-3" style={{ width: 142, height: 142 }}>
      <svg width="130" height="130" style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx="65" cy="65" r={radius}
          fill="none"
          stroke="#e7e0d4"
          strokeWidth={strokeWidth}
        />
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
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-3xl font-bold font-mono leading-none"
          style={{ color }}
        >
          {score}
        </span>
        <span className="mt-1 text-[9px] font-mono tracking-[0.28em] text-muted">
          SCORE
        </span>
        <span className="mt-0.5 text-[10px] font-medium" style={{ color }}>
          {label}
        </span>
      </div>
    </div>
  );
}
