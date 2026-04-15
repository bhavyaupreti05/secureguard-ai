import { cn } from "../../lib/utils";

/* ── Severity badge config ─────────────────────────────── */
const SEVERITY = {
  critical: { label: "CRITICAL", cls: "bg-red-500/10 text-red-400 border-red-500/30"    },
  high:     { label: "HIGH",     cls: "bg-orange-500/10 text-orange-400 border-orange-500/30" },
  medium:   { label: "MEDIUM",   cls: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30" },
  low:      { label: "LOW",      cls: "bg-green-500/10 text-green-400 border-green-500/30"   },
  info:     { label: "INFO",     cls: "bg-blue-500/10 text-blue-400 border-blue-500/30"    },
};

/**
 * SeverityBadge — pill badge for vuln severity levels
 */
export function SeverityBadge({ severity, className }) {
  const cfg = SEVERITY[severity?.toLowerCase()] || SEVERITY.info;
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded",
        "text-[10px] font-bold tracking-widest font-mono border",
        cfg.cls,
        className
      )}
    >
      {cfg.label}
    </span>
  );
}

/**
 * LiveBadge — pulsing green LIVE indicator for navbar
 */
export function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
      text-xs font-mono font-semibold tracking-wide
      bg-accent/10 text-accent border border-accent/30">
      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
      LIVE
    </span>
  );
}

/**
 * StatusBadge — generic colored badge
 */
export function StatusBadge({ label, color = "blue" }) {
  const colorMap = {
    blue:   "bg-blue-500/10 text-blue-400 border-blue-500/30",
    green:  "bg-green-500/10 text-green-400 border-green-500/30",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    red:    "bg-red-500/10 text-red-400 border-red-500/30",
  };
  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full",
      "text-[11px] font-mono font-medium border",
      colorMap[color] || colorMap.blue
    )}>
      {label}
    </span>
  );
}
