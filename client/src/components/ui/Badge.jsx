import { cn } from "../../lib/utils";

/* ── Severity badge config ─────────────────────────────── */
const SEVERITY = {
  critical: { label: "CRITICAL", cls: "bg-red-50 text-red-800 border-red-200" },
  high: { label: "HIGH", cls: "bg-orange-50 text-orange-800 border-orange-200" },
  medium: { label: "MEDIUM", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  low: { label: "LOW", cls: "bg-green-50 text-green-800 border-green-200" },
  info: { label: "INFO", cls: "bg-stone-100 text-stone-700 border-stone-200" },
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
      bg-accent/10 text-accent border border-accent/20">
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
    blue: "bg-stone-100 text-stone-700 border-stone-200",
    green: "bg-green-50 text-green-800 border-green-200",
    purple: "bg-rose-50 text-rose-700 border-rose-200",
    red: "bg-red-50 text-red-800 border-red-200",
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
